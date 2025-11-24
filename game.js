// 游戏状态管理
class GameState {
    constructor() {
        this.currentRoute = null;
        this.currentSceneId = null;
        this.currentDialogueIndex = 0;
        this.trust = 0;
        this.saveData = null;
        this.autoPlay = false;
        this.skipMode = false;
        this.readScenes = new Set();
    }

    loadSaveData() {
        const saved = localStorage.getItem('gameSave');
        if (saved) {
            try {
                this.saveData = JSON.parse(saved);
                return true;
            } catch (e) {
                console.error('读取存档失败:', e);
                return false;
            }
        }
        return false;
    }

    saveGame() {
        const saveData = {
            route: this.currentRoute,
            sceneId: this.currentSceneId,
            dialogueIndex: this.currentDialogueIndex,
            trust: this.trust,
            readScenes: Array.from(this.readScenes),
            timestamp: Date.now()
        };
        localStorage.setItem('gameSave', JSON.stringify(saveData));
        alert('游戏已保存！');
    }

    loadGame() {
        if (this.loadSaveData() && this.saveData) {
            this.currentRoute = this.saveData.route;
            this.currentSceneId = this.saveData.sceneId;
            this.currentDialogueIndex = this.saveData.dialogueIndex || 0;
            this.trust = this.saveData.trust || 0;
            if (this.saveData.readScenes) {
                this.readScenes = new Set(this.saveData.readScenes);
            }
            return true;
        }
        return false;
    }

    clearSave() {
        localStorage.removeItem('gameSave');
        this.saveData = null;
    }
}

// 游戏主类
class Game {
    constructor() {
        this.state = new GameState();
        this.currentScene = null;
        this.typeWriterTimer = null;
        this.bgMusic = document.getElementById('bgMusic');
        this.musicEnabled = this.loadMusicSetting();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initMusic();
        this.showScreen('mainMenu');
    }

    initMusic() {
        // 设置音乐初始状态
        if (this.musicEnabled) {
            this.bgMusic.volume = 0.5; // 设置音量为50%
            this.bgMusic.play().catch(e => {
                console.log('自动播放被阻止，需要用户交互后播放');
            });
        }
        this.updateMusicButton();
    }

    loadMusicSetting() {
        const saved = localStorage.getItem('musicEnabled');
        return saved !== null ? saved === 'true' : true; // 默认开启
    }

    saveMusicSetting() {
        localStorage.setItem('musicEnabled', this.musicEnabled);
    }

    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        this.saveMusicSetting();
        
        if (this.musicEnabled) {
            this.bgMusic.play().catch(e => {
                console.log('播放音乐失败:', e);
            });
        } else {
            this.bgMusic.pause();
        }
        this.updateMusicButton();
    }

    updateMusicButton() {
        // 更新所有音乐按钮
        const buttons = [
            document.getElementById('musicToggleBtn'),
            document.getElementById('mainMenuMusicBtn'),
            document.getElementById('routeSelectMusicBtn')
        ];
        buttons.forEach(btn => {
            if (btn) {
                btn.textContent = this.musicEnabled ? '🔊' : '🔇';
            }
        });
    }

    setupEventListeners() {
        // 主菜单按钮
        document.getElementById('startBtn').addEventListener('click', () => {
            this.showScreen('routeSelect');
        });

        document.getElementById('loadBtn').addEventListener('click', () => {
            if (this.state.loadGame()) {
                this.startGame(this.state.currentRoute, false);
            } else {
                alert('没有找到存档！');
            }
        });

        document.getElementById('aboutBtn').addEventListener('click', () => {
            this.showScreen('aboutScreen');
        });

        // 路线选择
        document.querySelectorAll('.route-card').forEach(card => {
            card.addEventListener('click', () => {
                const route = card.dataset.route;
                this.startGame(route, true);
            });
        });

        document.getElementById('backToMenuBtn').addEventListener('click', () => {
            this.showScreen('mainMenu');
        });

        // 关于页面返回
        document.getElementById('backFromAboutBtn').addEventListener('click', () => {
            this.showScreen('mainMenu');
        });

        // 游戏控制
        document.getElementById('menuToggleBtn').addEventListener('click', () => {
            this.toggleGameMenu();
        });

        document.getElementById('closeMenuBtn').addEventListener('click', () => {
            this.toggleGameMenu();
        });

        document.getElementById('saveBtn').addEventListener('click', () => {
            this.state.saveGame();
            this.toggleGameMenu();
        });

        document.getElementById('loadGameBtn').addEventListener('click', () => {
            if (this.state.loadGame()) {
                this.loadScene(this.state.currentSceneId);
                this.toggleGameMenu();
            } else {
                alert('没有找到存档！');
            }
        });

        document.getElementById('skipBtn').addEventListener('click', () => {
            this.state.skipMode = !this.state.skipMode;
            document.getElementById('skipBtn').textContent = 
                this.state.skipMode ? '取消跳过' : '跳过已读';
            this.toggleGameMenu();
        });

        document.getElementById('autoBtn').addEventListener('click', () => {
            this.state.autoPlay = !this.state.autoPlay;
            document.getElementById('autoBtn').textContent = 
                this.state.autoPlay ? '取消自动' : '自动播放';
            // 如果开启自动播放且当前有对话，继续播放
            if (this.state.autoPlay && this.currentScene) {
                const hasMoreDialogues = this.state.currentDialogueIndex < this.currentScene.dialogues.length;
                if (hasMoreDialogues) {
                    // 如果当前对话已显示完整，直接继续下一句
                    const dialogText = document.getElementById('dialogText');
                    const fullText = this.currentScene.dialogues[this.state.currentDialogueIndex]?.text;
                    if (dialogText.textContent.length >= fullText.length) {
                        setTimeout(() => {
                            this.nextDialogue();
                        }, 500);
                    }
                }
            }
            this.toggleGameMenu();
        });

        document.getElementById('backToMainBtn').addEventListener('click', () => {
            if (confirm('确定要返回主菜单吗？未保存的进度将丢失。')) {
                this.showScreen('mainMenu');
                this.state = new GameState();
            }
        });

        // 对话框点击
        document.getElementById('dialogBox').addEventListener('click', () => {
            if (!this.state.autoPlay && !document.getElementById('choiceBox').classList.contains('hidden')) {
                return;
            }
            this.nextDialogue();
        });

        // 跳过按钮
        document.getElementById('skipToggleBtn').addEventListener('click', () => {
            if (this.state.skipMode && this.currentScene && this.state.readScenes.has(this.currentScene.id)) {
                this.skipToNextScene();
            } else {
                this.nextDialogue();
            }
        });

        // 音乐开关按钮（游戏界面）
        const musicToggleBtn = document.getElementById('musicToggleBtn');
        if (musicToggleBtn) {
            musicToggleBtn.addEventListener('click', () => {
                this.toggleMusic();
            });
        }

        // 音乐开关按钮（主菜单）
        const mainMenuMusicBtn = document.getElementById('mainMenuMusicBtn');
        if (mainMenuMusicBtn) {
            mainMenuMusicBtn.addEventListener('click', () => {
                this.toggleMusic();
            });
        }

        // 音乐开关按钮（路线选择）
        const routeSelectMusicBtn = document.getElementById('routeSelectMusicBtn');
        if (routeSelectMusicBtn) {
            routeSelectMusicBtn.addEventListener('click', () => {
                this.toggleMusic();
            });
        }
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
        // 更新音乐按钮状态
        this.updateMusicButton();
    }

    startGame(route, isNewGame) {
        this.state.currentRoute = route;
        const routeData = gameData.routes[route];
        
        if (!routeData || !routeData.scenes || routeData.scenes.length === 0) {
            console.error('路线数据错误');
            return;
        }

        if (isNewGame) {
            this.state.trust = 0;
            this.state.currentDialogueIndex = 0;
            this.state.readScenes.clear();
            this.state.currentSceneId = routeData.scenes[0].id;
        }

        // 确保音乐在游戏开始时播放
        if (this.musicEnabled && this.bgMusic.paused) {
            this.bgMusic.play().catch(e => {
                console.log('播放音乐失败:', e);
            });
        }

        this.showScreen('gameScreen');
        this.loadScene(this.state.currentSceneId);
    }

    loadScene(sceneId) {
        const routeData = gameData.routes[this.state.currentRoute];
        this.currentScene = routeData.scenes.find(s => s.id === sceneId);

        if (!this.currentScene) {
            console.error('场景不存在:', sceneId);
            return;
        }

        // 标记为已读
        this.state.readScenes.add(sceneId);
        this.state.currentSceneId = sceneId;
        this.state.currentDialogueIndex = 0;

        // 更新背景
        const background = document.getElementById('background');
        background.className = 'background ' + this.currentScene.background;

        // 初始化角色立绘（默认隐藏，在对话时根据发言者显示）
        const characterSprite = document.getElementById('characterSprite');
        characterSprite.className = 'character-sprite';
        characterSprite.classList.remove('visible', 'female', 'male');

        // 显示对话框
        document.getElementById('choiceBox').classList.add('hidden');
        document.getElementById('dialogBox').classList.remove('hidden');

        // 检查是否跳过
        if (this.state.skipMode && this.state.readScenes.has(sceneId) && sceneId !== this.currentScene.id) {
            this.skipToNextScene();
            return;
        }

        // 显示对话
        this.showDialogue();
    }

    showDialogue() {
        if (!this.currentScene || !this.currentScene.dialogues) {
            console.error('对话数据不存在');
            return;
        }

        const dialogue = this.currentScene.dialogues[this.state.currentDialogueIndex];
        
        if (!dialogue) {
            // 对话结束，显示选项或进入下一场景
            if (this.currentScene.choices && this.currentScene.choices.length > 0) {
                this.showChoices();
            } else if (this.currentScene.next) {
                if (this.currentScene.next === 'end') {
                    this.showEnding();
                } else {
                    this.loadScene(this.currentScene.next);
                }
            } else {
                this.showEnding();
            }
            return;
        }

        // 更新对话框
        document.getElementById('dialogName').textContent = dialogue.speaker;
        const dialogText = document.getElementById('dialogText');
        dialogText.textContent = '';
        
        // 根据发言者显示/隐藏角色立绘
        const characterSprite = document.getElementById('characterSprite');
        const speaker = dialogue.speaker;
        const isFemale = characterSprite.classList.contains('female');
        const isMale = characterSprite.classList.contains('male');
        const isVisible = characterSprite.classList.contains('visible');
        
        // 如果是林若薇发言
        if (speaker === '林若薇') {
            // 移除其他角色类和visible类
            characterSprite.classList.remove('visible', 'male');
            characterSprite.classList.add('female');
            // 强制显示立绘
            characterSprite.style.display = 'block';
            setTimeout(() => {
                characterSprite.classList.add('visible');
                console.log('显示林若薇立绘', characterSprite.classList.toString());
            }, 50);
        } 
        // 如果是周行止发言
        else if (speaker === '周行止') {
            // 移除其他角色类和visible类
            characterSprite.classList.remove('visible', 'female');
            characterSprite.classList.add('male');
            // 强制显示立绘
            characterSprite.style.display = 'block';
            setTimeout(() => {
                characterSprite.classList.add('visible');
                console.log('显示周行止立绘', characterSprite.classList.toString());
            }, 50);
        }
        // 其他情况（旁白、玩家等）隐藏立绘
        else {
            characterSprite.classList.remove('visible');
            // 不隐藏元素，只是让它透明
        }
        
        // 打字机效果
        this.typeWriter(dialogText, dialogue.text, () => {
            if (this.state.autoPlay) {
                setTimeout(() => {
                    this.nextDialogue();
                }, 2000);
            }
        });
    }

    typeWriter(element, text, callback) {
        // 清除之前的定时器
        if (this.typeWriterTimer) {
            clearInterval(this.typeWriterTimer);
        }
        
        let index = 0;
        const speed = 30;
        
        this.typeWriterTimer = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(this.typeWriterTimer);
                this.typeWriterTimer = null;
                if (callback) callback();
            }
        }, speed);
    }

    nextDialogue() {
        if (!this.currentScene) return;

        const dialogText = document.getElementById('dialogText');
        const fullText = this.currentScene.dialogues[this.state.currentDialogueIndex]?.text;
        
        // 如果正在打字，直接显示完整文本并清除定时器
        if (this.typeWriterTimer && dialogText.textContent.length < fullText.length) {
            clearInterval(this.typeWriterTimer);
            this.typeWriterTimer = null;
            dialogText.textContent = fullText;
            // 如果自动播放，等待一下再继续
            if (this.state.autoPlay) {
                setTimeout(() => {
                    this.state.currentDialogueIndex++;
                    this.showDialogue();
                }, 500);
            }
            return;
        }

        this.state.currentDialogueIndex++;
        this.showDialogue();
    }

    showChoices() {
        if (!this.currentScene.choices) return;

        document.getElementById('dialogBox').classList.add('hidden');
        const choiceBox = document.getElementById('choiceBox');
        choiceBox.classList.remove('hidden');

        const choicesContainer = document.getElementById('choices');
        choicesContainer.innerHTML = '';

        this.currentScene.choices.forEach((choice, index) => {
            const choiceElement = document.createElement('button');
            choiceElement.className = 'choice-item';
            choiceElement.textContent = choice.text;
            choiceElement.addEventListener('click', () => {
                this.selectChoice(choice);
            });
            choicesContainer.appendChild(choiceElement);
        });
    }

    selectChoice(choice) {
        // 更新信任度
        if (choice.trustChange) {
            this.state.trust += choice.trustChange;
            this.updateTrustDisplay();
        }

        // 隐藏选项框
        document.getElementById('choiceBox').classList.add('hidden');

        // 跳转到下一场景
        if (choice.next) {
            this.loadScene(choice.next);
        }
    }

    skipToNextScene() {
        if (this.currentScene && this.currentScene.next && this.currentScene.next !== 'end') {
            this.loadScene(this.currentScene.next);
        } else {
            this.showEnding();
        }
    }

    showEnding() {
        const routeData = gameData.routes[this.state.currentRoute];
        const endingText = "感谢你的陪伴。\n\n好奇不是错，不确定不是错，害怕也不是错。\n错的是让你觉得这些必须一个人扛。\n\n如果你需要帮助，请寻求专业的心理咨询支持。";
        
        document.getElementById('dialogName').textContent = '旁白';
        document.getElementById('dialogText').textContent = endingText;
        document.getElementById('dialogBox').classList.remove('hidden');
        document.getElementById('choiceBox').classList.add('hidden');
        
        // 清除存档
        setTimeout(() => {
            if (confirm('游戏结束。是否清除存档？')) {
                this.state.clearSave();
            }
            this.showScreen('mainMenu');
            this.state = new GameState();
        }, 5000);
    }

    updateTrustDisplay() {
        const maxTrust = 100;
        const percentage = Math.min((this.state.trust / maxTrust) * 100, 100);
        document.getElementById('trustFill').style.width = percentage + '%';
        document.getElementById('trustValue').textContent = this.state.trust;
    }

    toggleGameMenu() {
        const menu = document.getElementById('gameMenu');
        menu.classList.toggle('hidden');
    }

}

// 初始化游戏
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});
