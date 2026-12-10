// 세 축: 퇴근 우선(L) ↔ 일 몰입(W), 혼자가 편함(S) ↔ 같이가 좋음(G), 계획형(P) ↔ 즉흥형(I)
export type Axis = "work" | "social" | "plan";
export type Side = "L" | "W" | "S" | "G" | "P" | "I";

export type TypeCode =
  | "LSP"
  | "LSI"
  | "LGP"
  | "LGI"
  | "WSP"
  | "WSI"
  | "WGP"
  | "WGI";

export type Personality = {
  code: TypeCode;
  emoji: string;
  name: string;
  tagline: string;
  traits: string[];
  bestMatch: TypeCode;
  bestReason: string;
  hardMatch: TypeCode;
  hardReason: string;
  hardTip: string;
};

export const TYPE_CODES: TypeCode[] = [
  "LSP",
  "LSI",
  "LGP",
  "LGI",
  "WSP",
  "WSI",
  "WGP",
  "WGI",
];

export function isTypeCode(value: string): value is TypeCode {
  return (TYPE_CODES as string[]).includes(value);
}

// 잘 맞는 성향: 같은 일·사람 취향에 계획/즉흥이 반대라 서로 빈 곳을 채운다.
// 어려운 성향: 세 축이 모두 반대다.
export const PERSONALITIES: Record<TypeCode, Personality> = {
  LSP: {
    code: "LSP",
    emoji: "⏰",
    name: "6시 정각 칼퇴 장인",
    tagline: "5시 50분에 이미 퇴근 동선 시뮬레이션 완료",
    traits: [
      "오늘 할 일은 오늘 안에, 단 업무 시간 안에 끝낸다",
      "퇴근 후 일정까지 캘린더에 색깔별로 정리돼 있다",
      "회식 공지는 최소 일주일 전에 받아야 마음이 편하다",
    ],
    bestMatch: "LSI",
    bestReason:
      "칼퇴라는 같은 꿈을 꾸면서, 즉흥 마법사가 내 빡빡한 일정에 숨 쉴 틈을 만들어 줘요.",
    hardMatch: "WGI",
    hardReason:
      "5시 58분에 \"우리 지금 다 같이 새 아이디어 하나만 해 볼까요?\"를 외치는 사람이에요.",
    hardTip:
      "\"내일 오전 10시에 30분 잡을게요\"처럼 시간을 박아서 제안해 보세요. 돌격대장의 열정은 살리고 내 퇴근도 지킬 수 있어요.",
  },
  LSI: {
    code: "LSI",
    emoji: "🪄",
    name: "조용한 탈출 마법사",
    tagline: "눈 깜짝할 새 사라지는 퇴근의 달인",
    traits: [
      "인사는 했는데 언제 나갔는지 아무도 모른다",
      "계획은 없지만 집에 가고 싶은 마음은 확실하다",
      "회식 자리에서 화장실 간다더니 그대로 집에 도착해 있다",
    ],
    bestMatch: "LSP",
    bestReason:
      "칼퇴 장인이 깔아 둔 퇴근 동선에 올라타면 탈출 성공률이 두 배가 돼요.",
    hardMatch: "WGP",
    hardReason:
      "회의록에 내 이름과 다음 주 할 일까지 적어 두는 반장님 앞에서는 사라지기가 어려워요.",
    hardTip:
      "반장님은 \"언제까지\"가 정해지면 마음이 놓이는 사람이에요. 사라지기 전에 한 줄만 남겨 보세요. \"이건 목요일까지 드릴게요!\"",
  },
  LGP: {
    code: "LGP",
    emoji: "🚩",
    name: "칼퇴 원정대 대장",
    tagline: "\"6시에 다 같이 나가는 거다?\" 팀 단위 칼퇴 주동자",
    traits: [
      "퇴근 후 맛집 원정을 미리 예약해 두고 사람을 모은다",
      "단톡방 공지 담당. 투표 기능을 사랑한다",
      "칼퇴도 같이 해야 덜 눈치 보인다는 걸 안다",
    ],
    bestMatch: "LGI",
    bestReason:
      "대장이 예약하면 요정이 메뉴를 골라 줘요. 퇴근 후 모임이 끊기지 않는 최강 콤비예요.",
    hardMatch: "WSI",
    hardReason:
      "다 같이 나가자는데 혼자 남아서 \"이것만 하고요...\" 하다가 새벽까지 가는 사람이에요.",
    hardTip:
      "억지로 끌고 나가기보다 \"끝나면 합류해요, 자리 맡아 둘게요\"라고 말해 두세요. 폭격기는 문이 열려 있다는 걸 알면 언젠가 와요.",
  },
  LGI: {
    code: "LGI",
    emoji: "🧚",
    name: "점심 메뉴 결정 요정",
    tagline: "\"아무거나\" 앞에서 3초 만에 답을 내는 사람",
    traits: [
      "팀 분위기가 처지면 갑자기 간식을 들고 나타난다",
      "계획은 없지만 사람만 있으면 어디든 즐겁다",
      "칼퇴 후 번개 모임 성사율 1위",
    ],
    bestMatch: "LGP",
    bestReason:
      "요정의 즉흥 아이디어를 원정대 대장이 현실로 만들어 줘요. 둘이 있으면 저녁 약속이 생겨요.",
    hardMatch: "WSP",
    hardReason:
      "\"오늘 점심 뭐 먹지?\" 했더니 한 달 치 식단표를 보여 주는 수도승이에요.",
    hardTip:
      "수도승에게는 선택지를 두 개로 좁혀서 물어보세요. \"김치찌개 아니면 돈가스?\" 고민할 시간이 줄어들면 수도승도 웃어요.",
  },
  WSP: {
    code: "WSP",
    emoji: "📊",
    name: "엑셀 수도승",
    tagline: "VLOOKUP 앞에서 마음의 평화를 찾는 사람",
    traits: [
      "단축키만으로 하루를 버틸 수 있다",
      "조용히 일하다 보면 어느새 모든 일이 정리돼 있다",
      "계획에 없던 회의가 잡히면 마음속 셀이 빨개진다",
    ],
    bestMatch: "WSI",
    bestReason:
      "폭격기가 던진 아이디어를 수도승이 표로 정리하면 진짜 결과물이 나와요.",
    hardMatch: "LGI",
    hardReason:
      "집중하고 있는데 \"우리 오늘 간식 뭐 먹을래요?\"가 3분마다 날아와요.",
    hardTip:
      "\"3시에 쉬는 시간 가질게요!\"라고 미리 시간을 정해 두세요. 요정은 기다려 주고, 수도승은 집중을 지킬 수 있어요.",
  },
  WSI: {
    code: "WSI",
    emoji: "💥",
    name: "새벽 3시 아이디어 폭격기",
    tagline: "샤워하다 떠오른 아이디어를 새벽에 메모장에 투하",
    traits: [
      "몰입하면 밥 먹는 것도 잊는다",
      "계획서는 없지만 결과물은 어떻게든 나온다",
      "혼자 있을 때 가장 위험한(=창의적인) 사람",
    ],
    bestMatch: "WSP",
    bestReason:
      "폭격기의 아이디어 파편을 수도승이 하나하나 정리해 줘요. 둘이 만나면 기획서가 완성돼요.",
    hardMatch: "LGP",
    hardReason:
      "한창 불붙었는데 \"6시다! 다 같이 나가자!\"며 노트북을 덮게 만드는 대장이에요.",
    hardTip:
      "대장의 칼퇴 원정은 가끔 따라가 보세요. 퇴근길 수다에서 다음 아이디어가 떨어질지도 몰라요.",
  },
  WGP: {
    code: "WGP",
    emoji: "📝",
    name: "회의록 지키는 반장님",
    tagline: "\"그럼 정리하면요\"로 모든 회의를 끝내는 사람",
    traits: [
      "회의가 끝나면 5분 안에 회의록이 공유된다",
      "누가 뭘 언제까지 하는지 다 알고 있다",
      "팀이 같이 굴러가야 마음이 놓인다",
    ],
    bestMatch: "WGI",
    bestReason:
      "돌격대장이 \"일단 해 보자!\"를 외치면 반장님이 \"그럼 순서는 이렇게\"로 받아 줘요. 추진력 만렙 팀이에요.",
    hardMatch: "LSI",
    hardReason:
      "회의록에 할 일을 적어 두려고 고개를 들면 이미 사라지고 없는 마법사예요.",
    hardTip:
      "마법사에게는 회의 중에 바로 \"이건 언제까지 가능할까요?\"를 물어보세요. 사라지기 전에 약속을 받아 두는 게 비결이에요.",
  },
  WGI: {
    code: "WGI",
    emoji: "🚀",
    name: "일단 해보자 돌격대장",
    tagline: "\"이거 재밌겠는데요?\" 한마디로 일을 벌이는 사람",
    traits: [
      "아이디어가 떠오르면 바로 사람을 모은다",
      "계획은 달리면서 세우는 것",
      "팀에 활기를 불어넣지만, 가끔 일도 같이 불어난다",
    ],
    bestMatch: "WGP",
    bestReason:
      "돌격대장이 벌인 일을 반장님이 깔끔하게 정리해 줘요. 둘이면 일이 진짜로 끝나요.",
    hardMatch: "LSP",
    hardReason:
      "신나서 \"지금 같이 해 봐요!\" 했는데 시계를 보니 5시 58분, 칼퇴 장인이 가방을 메고 있어요.",
    hardTip:
      "장인에게는 \"내일 오전에 30분만 같이 봐 줄래요?\"처럼 시간을 정해 부탁하세요. 정해진 시간 안에서는 누구보다 꼼꼼한 사람이에요.",
  },
};
