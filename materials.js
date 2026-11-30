const MATERIALS={
  "version": "full-9-methods-2026-11-30",
  "sequence": [
    "个人情况",
    "风险规避",
    "对 AI 的态度",
    "模拟购物",
    "感知效率",
    "感知任务契合度",
    "感知自主性",
    "感知控制",
    "使用意愿与金额",
    "操纵检验",
    "注意力检验"
  ],
  "groups": [
    {
      "id": "G1",
      "mode": "L1",
      "withdraw": false,
      "category": "抽纸",
      "price": 9,
      "budget": 20,
      "assignment": "manual"
    },
    {
      "id": "G2",
      "mode": "L1",
      "withdraw": true,
      "category": "抽纸",
      "price": 9,
      "budget": 20,
      "assignment": "manual"
    },
    {
      "id": "G3",
      "mode": "L2",
      "withdraw": false,
      "category": "抽纸",
      "price": 9,
      "budget": 20,
      "assignment": "manual"
    },
    {
      "id": "G4",
      "mode": "L2",
      "withdraw": true,
      "category": "抽纸",
      "price": 9,
      "budget": 20,
      "assignment": "manual"
    },
    {
      "id": "G5",
      "mode": "L3",
      "withdraw": false,
      "category": "抽纸",
      "price": 9,
      "budget": 20,
      "assignment": "manual"
    },
    {
      "id": "G6",
      "mode": "L3",
      "withdraw": true,
      "category": "抽纸",
      "price": 9,
      "budget": 20,
      "assignment": "manual"
    },
    {
      "id": "G7",
      "mode": "L1",
      "withdraw": false,
      "category": "笔记本电脑",
      "price": 4999,
      "budget": 6000,
      "assignment": "manual"
    },
    {
      "id": "G8",
      "mode": "L1",
      "withdraw": true,
      "category": "笔记本电脑",
      "price": 4999,
      "budget": 6000,
      "assignment": "manual"
    },
    {
      "id": "G9",
      "mode": "L2",
      "withdraw": false,
      "category": "笔记本电脑",
      "price": 4999,
      "budget": 6000,
      "assignment": "manual"
    },
    {
      "id": "G10",
      "mode": "L2",
      "withdraw": true,
      "category": "笔记本电脑",
      "price": 4999,
      "budget": 6000,
      "assignment": "manual"
    },
    {
      "id": "G11",
      "mode": "L3",
      "withdraw": false,
      "category": "笔记本电脑",
      "price": 4999,
      "budget": 6000,
      "assignment": "manual"
    },
    {
      "id": "G12",
      "mode": "L3",
      "withdraw": true,
      "category": "笔记本电脑",
      "price": 4999,
      "budget": 6000,
      "assignment": "manual"
    }
  ],
  "scales": {
    "RA": [
      {
        "id": "RA1",
        "text": "我对冒险尝试感到不自在。",
        "reverse": false
      },
      {
        "id": "RA2",
        "text": "我更喜欢结果可预见的情境。",
        "reverse": false
      },
      {
        "id": "RA3",
        "text": "在做决定之前，我希望能够完全确定事情会如何发展。",
        "reverse": false
      },
      {
        "id": "RA4",
        "text": "我会避免结果不确定的情境。",
        "reverse": false
      },
      {
        "id": "RA5",
        "text": "在新情境中，我能自如地随机应变。",
        "reverse": true
      },
      {
        "id": "RA6",
        "text": "在不确定的情境中必须做决定时，我会感到紧张。",
        "reverse": false
      }
    ],
    "BI": [
      {
        "id": "BI1",
        "text": "今后遇到类似购物任务，我打算使用刚才体验的购物方式。"
      },
      {
        "id": "BI2",
        "text": "今后遇到类似购物任务，我预计自己会使用这种购物方式。"
      },
      {
        "id": "BI3",
        "text": "未来三个月，如果有类似购物需求，我计划使用这种购物方式。"
      }
    ],
    "PE": [
      {
        "id": "PE1",
        "text": "使用这个系统能提高我购物时的效率。"
      },
      {
        "id": "PE2",
        "text": "使用这个系统能节省我购物的时间。"
      },
      {
        "id": "PE3",
        "text": "这个系统让购物变得更轻松。"
      },
      {
        "id": "PE4",
        "text": "在相同时间与精力投入下，这个系统能让我完成更多采购任务。"
      }
    ],
    "TTF": [
      {
        "id": "TTF1",
        "text": "我认为，这种 AI 购物模式提供的功能适合用于这次购物。"
      },
      {
        "id": "TTF2",
        "text": "我认为，这种 AI 购物模式提供的功能足以支持我完成这次购物。"
      },
      {
        "id": "TTF3",
        "text": "我认为，这种 AI 购物模式提供的功能符合这次购物任务的具体要求。"
      }
    ],
    "PA": [
      {
        "id": "PA1",
        "text": "采用这种方式购物，我仍然能按照自己的意愿作出选择。"
      },
      {
        "id": "PA2",
        "text": "采用这种方式购物，我的购买选择仍然基于自己的真实喜好和价值观。"
      },
      {
        "id": "PA3",
        "text": "采用这种方式购物，我仍然能按自己的方式安排购买。"
      },
      {
        "id": "PA4",
        "text": "采用这种方式购物，我的购买选择仍然能够体现真实的自己。"
      }
    ],
    "PC": [
      {
        "id": "PC1",
        "text": "只要我愿意，我就能否决或修改该 AI 支付服务作出的购买决定。"
      },
      {
        "id": "PC2",
        "text": "我能够为该 AI 支付服务设置它必须遵守的购买规则，例如支付限额或可购买的商品类别。"
      },
      {
        "id": "PC3",
        "text": "我能够随时轻松暂停该 AI 支付服务替我执行购买任务。"
      },
      {
        "id": "PC4",
        "text": "我能够彻底关闭该 AI 支付服务的代办功能，把购买和支付全部交回自己处理。"
      }
    ],
    "AI": [
      {
        "id": "AI1",
        "text": "我害怕人工智能。",
        "reverse": true
      },
      {
        "id": "AI2",
        "text": "我信任人工智能。",
        "reverse": false
      },
      {
        "id": "AI3",
        "text": "人工智能会毁灭人类。",
        "reverse": true
      },
      {
        "id": "AI4",
        "text": "人工智能会给人类带来益处。",
        "reverse": false
      },
      {
        "id": "AI5",
        "text": "人工智能会导致大量失业。",
        "reverse": true
      }
    ]
  },
  "decisions": {
    "mandatoryL1": true,
    "aiLiteracy": false,
    "recoverabilityScale": false,
    "optionalContact": true,
    "reducedBackground": true,
    "chatShopping": true,
    "separateInstructions": true,
    "composerCommands": true
  },
  "educationOptions": [
    "大专以下",
    "大专",
    "本科",
    "硕士研究生",
    "博士研究生"
  ]
};
