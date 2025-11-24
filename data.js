// 游戏数据
const gameData = {
    routes: {
        female: {
            name: "女生路线",
            character: "林若薇",
            characterName: "林若薇",
            scenes: [
                {
                    id: "female_scene1",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "旁白",
                            text: "周围的窃窃私语让玩家感到胸口被压住。"
                        },
                        {
                            speaker: "林若薇",
                            text: "你还好吗？你脸色不太对。"
                        }
                    ],
                    choices: [
                        {
                            text: "我讨厌自己的身体，它在变化，我觉得自己没准备好。",
                            next: "female_scene1_response1",
                            trustChange: 5
                        },
                        {
                            text: "别人都很自然，我好像只有我这样焦虑。",
                            next: "female_scene1_response2",
                            trustChange: 3
                        },
                        {
                            text: "我只是觉得……很羞耻，很不安。",
                            next: "female_scene1_response3",
                            trustChange: 7
                        }
                    ]
                },
                {
                    id: "female_scene1_response1",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "身体的成长没有标准。敏感不是弱点，害怕也不是失败。你不是一个人。"
                        },
                        {
                            speaker: "林若薇",
                            text: "每个人的身体都在以自己的节奏变化，这完全正常。重要的是，你要知道这些变化并不意味着你做错了什么。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我看到别人都很自信，只有我在害怕。",
                            next: "female_scene1_response1_1",
                            trustChange: 4
                        },
                        {
                            text: "我该怎么接受这些变化？",
                            next: "female_scene1_response1_2",
                            trustChange: 6
                        },
                        {
                            text: "谢谢你的理解，这让我感觉好多了。",
                            next: "female_scene1_response1_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "female_scene1_response1_1",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "自信可能是表面的。很多人都在掩饰自己的不安，只是我们看不到而已。"
                        },
                        {
                            speaker: "林若薇",
                            text: "你的感受是真实的，不需要和任何人比较。每个人都有自己的节奏和方式。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response1_2",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "接受是一个过程，不需要强迫自己立刻接受。"
                        },
                        {
                            speaker: "林若薇",
                            text: "你可以先从了解开始：了解这些变化是正常的，了解你的感受是合理的。慢慢来，给自己时间。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response1_3",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "能帮到你，我也很高兴。记住，你不需要一个人面对这些。"
                        },
                        {
                            speaker: "林若薇",
                            text: "如果以后还有困惑，随时可以找我聊聊。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response2",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "身体的成长没有标准。敏感不是弱点，害怕也不是失败。你不是一个人。"
                        },
                        {
                            speaker: "林若薇",
                            text: "看起来自然的人，可能也在内心经历着同样的困惑。只是我们习惯把不安藏在心里。"
                        }
                    ],
                    choices: [
                        {
                            text: "那我是不是太敏感了？",
                            next: "female_scene1_response2_1",
                            trustChange: 5
                        },
                        {
                            text: "为什么大家都要隐藏这些感受？",
                            next: "female_scene1_response2_2",
                            trustChange: 6
                        },
                        {
                            text: "我想我明白了，谢谢。",
                            next: "female_scene1_response2_3",
                            trustChange: 7
                        }
                    ]
                },
                {
                    id: "female_scene1_response2_1",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "敏感不是缺点。敏感意味着你能更深刻地感受和理解。"
                        },
                        {
                            speaker: "林若薇",
                            text: "重要的是，不要让敏感变成自我责备。你的感受是合理的，值得被尊重。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response2_2",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "因为我们被教导要'坚强'，要隐藏脆弱。但隐藏不等于解决。"
                        },
                        {
                            speaker: "林若薇",
                            text: "也许，当我们开始分享这些感受时，会发现其实很多人都有同样的困惑。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response2_3",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "不客气。记住，你并不孤单。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response3",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "身体的成长没有标准。敏感不是弱点，害怕也不是失败。你不是一个人。"
                        },
                        {
                            speaker: "林若薇",
                            text: "羞耻感往往来自于我们被教导'某些话题不能说'。但你的感受是真实的，值得被倾听和理解。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是觉得羞耻，这正常吗？",
                            next: "female_scene1_response3_1",
                            trustChange: 6
                        },
                        {
                            text: "我该怎么克服这种羞耻感？",
                            next: "female_scene1_response3_2",
                            trustChange: 7
                        },
                        {
                            text: "能说出来，我感觉轻松多了。",
                            next: "female_scene1_response3_3",
                            trustChange: 9
                        }
                    ]
                },
                {
                    id: "female_scene1_response3_1",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "感到羞耻是完全正常的。这不是你的错，而是社会文化的影响。"
                        },
                        {
                            speaker: "林若薇",
                            text: "重要的是，你要知道羞耻感是可以被理解和克服的。你不必永远被它困住。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response3_2",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "克服羞耻感需要时间和练习。你可以从小的步骤开始：承认自己的感受，和信任的人分享。"
                        },
                        {
                            speaker: "林若薇",
                            text: "记住，谈论这些话题不是羞耻的。了解自己的身体和感受，是每个人成长的权利。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene1_response3_3",
                    name: "体育课更衣室外",
                    background: "bg-corridor",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "这就是分享的力量。当我们把感受说出来时，它们就不再那么可怕了。"
                        },
                        {
                            speaker: "林若薇",
                            text: "记住，你永远不需要一个人承受这些。"
                        }
                    ],
                    next: "female_scene2"
                },
                {
                    id: "female_scene2",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "玩家",
                            text: "我觉得所有跟'性'相关的事都好羞耻，是不是我有问题？"
                        },
                        {
                            speaker: "林若薇",
                            text: "不是你有问题，是社会让'不能问'变成压力。性本身不肮脏，好奇是正常的。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是觉得难以启齿...",
                            next: "female_scene2_response1",
                            trustChange: 4
                        },
                        {
                            text: "那为什么大家都不谈论这些？",
                            next: "female_scene2_response2",
                            trustChange: 6
                        },
                        {
                            text: "我想了解更多，但不知道从哪里开始。",
                            next: "female_scene2_response3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "female_scene2_response1",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "难以启齿是正常的。我们从小就被暗示这些话题是'禁忌'。但记住，谈论不等于羞耻。"
                        },
                        {
                            speaker: "林若薇",
                            text: "当你准备好时，可以找一个你信任的人，或者专业的心理咨询师。你不必一个人承受。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我不知道该找谁。",
                            next: "female_scene2_response1_1",
                            trustChange: 5
                        },
                        {
                            text: "心理咨询师会理解我吗？",
                            next: "female_scene2_response1_2",
                            trustChange: 6
                        },
                        {
                            text: "我想我会试试的，谢谢。",
                            next: "female_scene2_response1_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "female_scene2_response1_1",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "可以从身边信任的人开始：家人、朋友、老师，或者学校的心理咨询师。"
                        },
                        {
                            speaker: "林若薇",
                            text: "如果暂时找不到合适的人，也可以先通过阅读专业的性教育资料来了解。重要的是，不要一个人承受。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response1_2",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "专业的心理咨询师受过专门训练，他们理解青少年的困惑，不会评判你。"
                        },
                        {
                            speaker: "林若薇",
                            text: "他们的工作就是帮助像你这样的青少年，所以你的感受对他们来说并不陌生。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response1_3",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "这需要勇气，但你已经迈出了第一步。记住，寻求帮助是勇敢的表现。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response2",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "因为沉默让误解更容易传播。当大家都不谈论时，我们就会觉得自己是'异类'。"
                        },
                        {
                            speaker: "林若薇",
                            text: "但事实是，很多人都有同样的困惑。只是我们需要打破这个沉默的循环。"
                        }
                    ],
                    choices: [
                        {
                            text: "那为什么社会要制造这种沉默？",
                            next: "female_scene2_response2_1",
                            trustChange: 6
                        },
                        {
                            text: "我该怎么做才能打破这个循环？",
                            next: "female_scene2_response2_2",
                            trustChange: 7
                        },
                        {
                            text: "我明白了，谢谢你的解释。",
                            next: "female_scene2_response2_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "female_scene2_response2_1",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "这是一个复杂的问题。可能是传统观念、文化背景，或者对'禁忌'话题的恐惧。"
                        },
                        {
                            speaker: "林若薇",
                            text: "但重要的是，我们这一代可以开始改变。从诚实面对自己的感受开始，从愿意倾听和理解开始。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response2_2",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "你可以从自己开始：诚实面对自己的感受，和信任的人分享。"
                        },
                        {
                            speaker: "林若薇",
                            text: "当你愿意谈论时，你就在为打破沉默做出贡献。每一个愿意分享的人，都在让这个话题变得更容易被讨论。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response2_3",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "不客气。记住，你并不孤单，很多人都在经历类似的困惑。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response3",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "这是很好的开始。你可以从阅读一些专业的、适合青少年的性教育资料开始。"
                        },
                        {
                            speaker: "林若薇",
                            text: "记住，了解自己的身体和感受，是每个人成长过程中的正常部分。"
                        }
                    ],
                    choices: [
                        {
                            text: "你能推荐一些资料吗？",
                            next: "female_scene2_response3_1",
                            trustChange: 7
                        },
                        {
                            text: "我担心看这些资料会不会不好？",
                            next: "female_scene2_response3_2",
                            trustChange: 5
                        },
                        {
                            text: "我会去了解的，谢谢。",
                            next: "female_scene2_response3_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "female_scene2_response3_1",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "你可以查找一些专业的青少年性教育网站，或者咨询学校的心理老师。"
                        },
                        {
                            speaker: "林若薇",
                            text: "重要的是选择权威、专业的资源，避免那些可能误导的信息。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response3_2",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "了解自己的身体和感受，从来都不是'不好'的事。这是你的权利。"
                        },
                        {
                            speaker: "林若薇",
                            text: "专业的性教育资料是科学、健康的，它们能帮助你更好地理解自己。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene2_response3_3",
                    name: "夜晚走廊",
                    background: "bg-night",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "很好。记住，了解自己是一个持续的过程，不要着急，慢慢来。"
                        }
                    ],
                    next: "female_scene3"
                },
                {
                    id: "female_scene3",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "旁白",
                            text: "夕阳透过窗户洒进教室，一切都显得那么安静而温暖。"
                        },
                        {
                            speaker: "林若薇",
                            text: "你知道吗？性认同的不确定，也是成长的一部分。"
                        },
                        {
                            speaker: "玩家",
                            text: "但我不知道自己是谁，这让我很害怕。"
                        },
                        {
                            speaker: "林若薇",
                            text: "你不必现在就给自己下定义。探索的过程本身就有意义。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我需要答案，我需要知道自己是谁。",
                            next: "female_scene3_1",
                            trustChange: 6
                        },
                        {
                            text: "探索的过程让我感到迷茫。",
                            next: "female_scene3_2",
                            trustChange: 5
                        },
                        {
                            text: "我想我明白了，谢谢你的开导。",
                            next: "female_scene3_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "female_scene3_1",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "我理解你想要答案的心情。但性认同不是一道有标准答案的题目。"
                        },
                        {
                            speaker: "林若薇",
                            text: "有些人很早就知道，有些人需要更多时间，有些人一生都在探索。这些都是正常的。"
                        }
                    ],
                    choices: [
                        {
                            text: "那如果我一直不确定呢？",
                            next: "female_ending1",
                            trustChange: 5
                        },
                        {
                            text: "我想我需要更多时间。",
                            next: "female_ending2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你愿意听我说这些。",
                            next: "female_ending3",
                            trustChange: 10
                        }
                    ]
                },
                {
                    id: "female_scene3_2",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "迷茫是探索的一部分。当你感到迷茫时，说明你在认真思考，这是好事。"
                        },
                        {
                            speaker: "林若薇",
                            text: "你不必急于找到答案。给自己一些空间，允许自己不确定。"
                        }
                    ],
                    choices: [
                        {
                            text: "那如果我一直不确定呢？",
                            next: "female_ending1",
                            trustChange: 5
                        },
                        {
                            text: "我想我需要更多时间。",
                            next: "female_ending2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你愿意听我说这些。",
                            next: "female_ending3",
                            trustChange: 10
                        }
                    ]
                },
                {
                    id: "female_scene3_3",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "能帮到你，我也很高兴。记住，你并不孤单。"
                        }
                    ],
                    choices: [
                        {
                            text: "那如果我一直不确定呢？",
                            next: "female_ending1",
                            trustChange: 5
                        },
                        {
                            text: "我想我需要更多时间。",
                            next: "female_ending2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你愿意听我说这些。",
                            next: "female_ending3",
                            trustChange: 10
                        }
                    ]
                },
                {
                    id: "female_ending1",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "不确定也没关系。很多人一生都在探索。重要的是，你允许自己有这样的空间。"
                        },
                        {
                            speaker: "旁白",
                            text: "好奇不是错，不确定不是错，害怕也不是错。错的是让你觉得这些必须一个人扛。"
                        }
                    ],
                    next: "end"
                },
                {
                    id: "female_ending2",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "时间会给你答案。在这个过程中，记住你并不孤单。"
                        },
                        {
                            speaker: "旁白",
                            text: "好奇不是错，不确定不是错，害怕也不是错。错的是让你觉得这些必须一个人扛。"
                        }
                    ],
                    next: "end"
                },
                {
                    id: "female_ending3",
                    name: "日落教室",
                    background: "bg-classroom",
                    characterSprite: "female",
                    dialogues: [
                        {
                            speaker: "林若薇",
                            text: "能和你分享这些，我也很感激。记住，寻求帮助不是软弱，而是勇气。"
                        },
                        {
                            speaker: "旁白",
                            text: "好奇不是错，不确定不是错，害怕也不是错。错的是让你觉得这些必须一个人扛。"
                        }
                    ],
                    next: "end"
                }
            ]
        },
        male: {
            name: "男生路线",
            character: "周行止",
            characterName: "周行止",
            scenes: [
                {
                    id: "male_scene1",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "旁白",
                            text: "午后的阳光洒在操场上，几个同学在远处打球。"
                        },
                        {
                            speaker: "玩家",
                            text: "我不知道自己喜欢谁，我怀疑自己的性取向。"
                        },
                        {
                            speaker: "周行止",
                            text: "喜欢谁不是选择题。无论喜欢男生还是女生，你的价值不会被改变。"
                        }
                    ],
                    choices: [
                        {
                            text: "那如果别人不理解我？",
                            next: "male_scene1_response1",
                            trustChange: 5
                        },
                        {
                            text: "我怕被排斥。",
                            next: "male_scene1_response2",
                            trustChange: 6
                        },
                        {
                            text: "我希望知道什么是正常。",
                            next: "male_scene1_response3",
                            trustChange: 4
                        }
                    ]
                },
                {
                    id: "male_scene1_response1",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不确定就是正常。你不需要现在给自己下定义。"
                        },
                        {
                            speaker: "周行止",
                            text: "别人的理解很重要，但更重要的是你对自己的理解。真正的朋友会接受真实的你。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我担心失去现在的朋友。",
                            next: "male_scene1_response1_1",
                            trustChange: 5
                        },
                        {
                            text: "我该怎么判断谁是真正的朋友？",
                            next: "male_scene1_response1_2",
                            trustChange: 6
                        },
                        {
                            text: "我想我明白了，谢谢。",
                            next: "male_scene1_response1_3",
                            trustChange: 7
                        }
                    ]
                },
                {
                    id: "male_scene1_response1_1",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "这种担心是正常的。但记住，如果朋友因为你的性取向而离开，那他们可能不是真正的朋友。"
                        },
                        {
                            speaker: "周行止",
                            text: "真正的朋友会接受真实的你。而且，你可能会因为做真实的自己而遇到更好的朋友。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response1_2",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "真正的朋友会尊重你的感受，不会因为你的性取向而改变对你的态度。"
                        },
                        {
                            speaker: "周行止",
                            text: "他们可能会好奇，但会以理解和尊重的态度对待你。如果对方表现出排斥或歧视，那可能不是真正的朋友。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response1_3",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不客气。记住，你的价值不会因为性取向而改变。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response2",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不确定就是正常。你不需要现在给自己下定义。"
                        },
                        {
                            speaker: "周行止",
                            text: "被排斥的恐惧是真实的。但记住，你的性取向不是你的全部。你还有很多值得被爱的地方。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是害怕被孤立。",
                            next: "male_scene1_response2_1",
                            trustChange: 5
                        },
                        {
                            text: "我该怎么面对可能的排斥？",
                            next: "male_scene1_response2_2",
                            trustChange: 6
                        },
                        {
                            text: "谢谢你的理解，这让我感觉好多了。",
                            next: "male_scene1_response2_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "male_scene1_response2_1",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "害怕被孤立是人之常情。但记住，你不需要所有人的接受。"
                        },
                        {
                            speaker: "周行止",
                            text: "找到那些真正理解和支持你的人，比拥有很多表面朋友更重要。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response2_2",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "面对排斥需要勇气，但你不必一个人面对。可以寻求支持：朋友、家人、心理咨询师，或者LGBTQ+支持组织。"
                        },
                        {
                            speaker: "周行止",
                            text: "记住，排斥你的人的问题，不是你的问题。你的价值不会因为他们的态度而改变。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response2_3",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "能帮到你，我也很高兴。记住，你并不孤单，很多人都在经历类似的困惑。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response3",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不确定就是正常。你不需要现在给自己下定义。"
                        },
                        {
                            speaker: "周行止",
                            text: "没有单一的'正常'。每个人的感受都是独特的。重要的是诚实面对自己。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是想知道什么是'正常'的。",
                            next: "male_scene1_response3_1",
                            trustChange: 5
                        },
                        {
                            text: "诚实面对自己是什么意思？",
                            next: "male_scene1_response3_2",
                            trustChange: 6
                        },
                        {
                            text: "我想我明白了，谢谢。",
                            next: "male_scene1_response3_3",
                            trustChange: 7
                        }
                    ]
                },
                {
                    id: "male_scene1_response3_1",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "'正常'是一个相对的概念。在性取向方面，没有单一的'正常'标准。"
                        },
                        {
                            speaker: "周行止",
                            text: "无论是异性恋、同性恋、双性恋，还是不确定，都是正常的。重要的是你的感受是真实的。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response3_2",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "诚实面对自己，意味着承认你的真实感受，不强迫自己符合别人的期望。"
                        },
                        {
                            speaker: "周行止",
                            text: "允许自己不确定，允许自己探索，允许自己改变。这些都是诚实面对自己的表现。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene1_response3_3",
                    name: "操场",
                    background: "bg-playground",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不客气。记住，给自己时间和空间去探索，这是你的权利。"
                        }
                    ],
                    next: "male_scene2"
                },
                {
                    id: "male_scene2",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "旁白",
                            text: "天台上，晚风轻拂，城市的灯光在远处闪烁。"
                        },
                        {
                            speaker: "玩家",
                            text: "我对一些事很好奇，又很害怕自己是不是怪异。"
                        },
                        {
                            speaker: "周行止",
                            text: "青少年的好奇很正常。重要的是方式：安全、不冲动、不伤害自己或他人。"
                        }
                    ],
                    choices: [
                        {
                            text: "那怎样算健康的方式？",
                            next: "male_scene2_response1",
                            trustChange: 7
                        },
                        {
                            text: "我怕越压抑越想。",
                            next: "male_scene2_response2",
                            trustChange: 6
                        },
                        {
                            text: "我应该怎么理解自己的想法？",
                            next: "male_scene2_response3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "male_scene2_response1",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "健康的方式包括：尊重自己和他人的边界，了解安全性知识，不强迫自己或他人。"
                        },
                        {
                            speaker: "周行止",
                            text: "如果你有疑问，可以咨询专业的心理咨询师或性教育工作者。"
                        }
                    ],
                    choices: [
                        {
                            text: "边界是什么意思？",
                            next: "male_scene2_response1_1",
                            trustChange: 6
                        },
                        {
                            text: "我该怎么了解安全性知识？",
                            next: "male_scene2_response1_2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你的建议。",
                            next: "male_scene2_response1_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "male_scene2_response1_1",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "边界是指你和他人的身体、情感和心理的界限。"
                        },
                        {
                            speaker: "周行止",
                            text: "健康的方式是尊重这些边界：不强迫他人，也不强迫自己。任何行为都应该是双方自愿的。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response1_2",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "你可以通过专业的性教育网站、书籍，或者咨询学校的性教育老师来了解。"
                        },
                        {
                            speaker: "周行止",
                            text: "重要的是选择权威、科学的资源，了解安全性行为、性健康等相关知识。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response1_3",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不客气。记住，健康和安全是最重要的。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response2",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "压抑往往会让想法更强烈。与其压抑，不如理解。"
                        },
                        {
                            speaker: "周行止",
                            text: "承认自己的好奇，然后找到合适的方式来处理这些感受。这需要时间和练习。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我不知道怎么处理这些感受。",
                            next: "male_scene2_response2_1",
                            trustChange: 6
                        },
                        {
                            text: "这需要多长时间？",
                            next: "male_scene2_response2_2",
                            trustChange: 5
                        },
                        {
                            text: "我想我会试试的，谢谢。",
                            next: "male_scene2_response2_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "male_scene2_response2_1",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "处理这些感受是一个学习的过程。你可以从了解开始：了解这些感受是正常的，了解如何以健康的方式表达。"
                        },
                        {
                            speaker: "周行止",
                            text: "如果感到困惑，可以寻求专业的帮助。心理咨询师或性教育工作者可以为你提供指导。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response2_2",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "这没有固定的时间表。每个人都有自己的节奏。"
                        },
                        {
                            speaker: "周行止",
                            text: "重要的是，给自己耐心和宽容。不要急于求成，慢慢来，你会找到适合自己的方式。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response2_3",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "这需要勇气，但你已经迈出了第一步。记住，寻求帮助是勇敢的表现。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response3",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "你的想法不需要被'理解'成对或错。它们只是存在。"
                        },
                        {
                            speaker: "周行止",
                            text: "重要的是，你如何对待这些想法。给自己一些空间，不要急于下判断。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我总是忍不住评判自己。",
                            next: "male_scene2_response3_1",
                            trustChange: 6
                        },
                        {
                            text: "我该怎么给自己空间？",
                            next: "male_scene2_response3_2",
                            trustChange: 7
                        },
                        {
                            text: "我明白了，谢谢。",
                            next: "male_scene2_response3_3",
                            trustChange: 8
                        }
                    ]
                },
                {
                    id: "male_scene2_response3_1",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "自我评判是人之常情，但你可以练习对自己更宽容。"
                        },
                        {
                            speaker: "周行止",
                            text: "当你想评判自己时，试着问：'如果我的朋友有这样的想法，我会怎么对待他？'然后以同样的方式对待自己。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response3_2",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "给自己空间，意味着允许自己有这些想法，不强迫自己立刻做出判断或决定。"
                        },
                        {
                            speaker: "周行止",
                            text: "你可以观察这些想法，了解它们，但不急于给它们贴上标签。时间会给你答案。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene2_response3_3",
                    name: "天台",
                    background: "bg-rooftop",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不客气。记住，你的想法是正常的，不需要被评判。"
                        }
                    ],
                    next: "male_scene3"
                },
                {
                    id: "male_scene3",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "旁白",
                            text: "夜晚的宿舍里，只有台灯的光亮。"
                        },
                        {
                            speaker: "玩家",
                            text: "我有时候会担心自己的身体变化，觉得不够'正常'。"
                        },
                        {
                            speaker: "周行止",
                            text: "青春期身体的变化因人而异，没有标准答案。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我看到别人都比我成熟。",
                            next: "male_scene3_1",
                            trustChange: 5
                        },
                        {
                            text: "我担心自己发育不正常。",
                            next: "male_scene3_2",
                            trustChange: 6
                        },
                        {
                            text: "我想我明白了，谢谢。",
                            next: "male_scene3_3",
                            trustChange: 7
                        }
                    ]
                },
                {
                    id: "male_scene3_1",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "每个人都有自己的节奏。有些人发育早，有些人发育晚，这都很正常。"
                        },
                        {
                            speaker: "周行止",
                            text: "外表上的成熟不代表什么。重要的是你内心的成长。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是忍不住比较。",
                            next: "male_ending1",
                            trustChange: 5
                        },
                        {
                            text: "我想接受自己，但很难。",
                            next: "male_ending2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你愿意和我聊这些。",
                            next: "male_ending3",
                            trustChange: 10
                        }
                    ]
                },
                {
                    id: "male_scene3_2",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "如果你真的担心，可以咨询医生。但大多数情况下，青春期发育的差异都是正常的。"
                        },
                        {
                            speaker: "周行止",
                            text: "重要的是，不要因为外表而否定自己的价值。你的价值不取决于身体的变化。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是忍不住比较。",
                            next: "male_ending1",
                            trustChange: 5
                        },
                        {
                            text: "我想接受自己，但很难。",
                            next: "male_ending2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你愿意和我聊这些。",
                            next: "male_ending3",
                            trustChange: 10
                        }
                    ]
                },
                {
                    id: "male_scene3_3",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "不客气。记住，你的身体变化是正常的，不需要和别人比较。"
                        }
                    ],
                    choices: [
                        {
                            text: "但我还是忍不住比较。",
                            next: "male_ending1",
                            trustChange: 5
                        },
                        {
                            text: "我想接受自己，但很难。",
                            next: "male_ending2",
                            trustChange: 7
                        },
                        {
                            text: "谢谢你愿意和我聊这些。",
                            next: "male_ending3",
                            trustChange: 10
                        }
                    ]
                },
                {
                    id: "male_ending1",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "比较是人之常情，但记住，每个人的身体都是独特的。"
                        },
                        {
                            speaker: "旁白",
                            text: "好奇不是错，不确定不是错，害怕也不是错。错的是让你觉得这些必须一个人扛。"
                        }
                    ],
                    next: "end"
                },
                {
                    id: "male_ending2",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "接受自己是一个过程，不需要急于求成。给自己一些耐心和宽容。"
                        },
                        {
                            speaker: "旁白",
                            text: "好奇不是错，不确定不是错，害怕也不是错。错的是让你觉得这些必须一个人扛。"
                        }
                    ],
                    next: "end"
                },
                {
                    id: "male_ending3",
                    name: "宿舍夜景",
                    background: "bg-dorm",
                    characterSprite: "male",
                    dialogues: [
                        {
                            speaker: "周行止",
                            text: "能和你分享这些，我也很感激。记住，寻求帮助是勇敢的表现。"
                        },
                        {
                            speaker: "旁白",
                            text: "好奇不是错，不确定不是错，害怕也不是错。错的是让你觉得这些必须一个人扛。"
                        }
                    ],
                    next: "end"
                }
            ]
        }
    }
};

