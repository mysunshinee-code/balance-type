import type { Axis, Side } from "./types";

export type Question = {
  id: number;
  axis: Axis;
  prompt: string;
  options: [{ label: string; side: Side }, { label: string; side: Side }];
};

// 축별 7·7·6문제. 마지막 문제(20번)는 계획 ↔ 즉흥 축의 동점 판정용이다.
export const QUESTIONS: Question[] = [
  {
    id: 1,
    axis: "work",
    prompt: "금요일 5시 59분, 팀장님이 \"잠깐 얘기 좀...\"",
    options: [
      { label: "월요일에 얘기해요! (가방은 이미 메고 있음)", side: "L" },
      { label: "네, 무슨 일이세요? (노트북을 다시 연다)", side: "W" },
    ],
  },
  {
    id: 2,
    axis: "social",
    prompt: "회식 1차가 끝났다. 2차 가자는 분위기!",
    options: [
      { label: "택시 앱부터 연다. 지금이 탈출 타이밍", side: "S" },
      { label: "노래방 첫 곡 예약은 내가", side: "G" },
    ],
  },
  {
    id: 3,
    axis: "plan",
    prompt: "3박 4일 여행을 간다면",
    options: [
      { label: "분 단위 일정표 엑셀 완성", side: "P" },
      { label: "비행기표만 끊고 일단 출발", side: "I" },
    ],
  },
  {
    id: 4,
    axis: "work",
    prompt: "휴가 중 업무 단톡방 알림 300개",
    options: [
      { label: "알림 끄고 바다를 본다", side: "L" },
      { label: "몰래 다 읽고 \"확인했습니다\"", side: "W" },
    ],
  },
  {
    id: 5,
    axis: "social",
    prompt: "점심시간이 됐다",
    options: [
      { label: "혼밥하며 유튜브 한 편", side: "S" },
      { label: "다 같이 줄 서는 맛집 원정", side: "G" },
    ],
  },
  {
    id: 6,
    axis: "plan",
    prompt: "중요한 회의 10분 전",
    options: [
      { label: "안건과 할 말을 이미 정리해 뒀다", side: "P" },
      { label: "들어가서 분위기 보고 말한다", side: "I" },
    ],
  },
  {
    id: 7,
    axis: "work",
    prompt: "평생 하나만 고른다면",
    options: [
      { label: "연봉 10% 인상 + 주 2회 야근", side: "W" },
      { label: "연봉 그대로 + 평생 칼퇴 보장", side: "L" },
    ],
  },
  {
    id: 8,
    axis: "social",
    prompt: "엘리베이터에 옆 팀 아는 사람이 탔다",
    options: [
      { label: "휴대폰 보는 척 집중", side: "S" },
      { label: "\"오랜만이에요!\" 근황 토크 시작", side: "G" },
    ],
  },
  {
    id: 9,
    axis: "plan",
    prompt: "마감이 일주일 남았다",
    options: [
      { label: "오늘부터 나눠서 미리 끝낸다", side: "P" },
      { label: "마감 1시간 전에 초인이 된다", side: "I" },
    ],
  },
  {
    id: 10,
    axis: "work",
    prompt: "어젯밤 꿈에 나온 것은",
    options: [
      { label: "끝내지 못한 엑셀 시트", side: "W" },
      { label: "퇴근길에 시킨 치킨", side: "L" },
    ],
  },
  {
    id: 11,
    axis: "social",
    prompt: "기다리던 주말이 왔다",
    options: [
      { label: "이불 밖은 위험해. 집에서 충전", side: "S" },
      { label: "약속 2개 이상은 잡아야 주말", side: "G" },
    ],
  },
  {
    id: 12,
    axis: "plan",
    prompt: "내 책상 위 풍경은",
    options: [
      { label: "펜까지 줄 맞춰 정렬", side: "P" },
      { label: "어디에 뭐가 있는지 나만 안다", side: "I" },
    ],
  },
  {
    id: 13,
    axis: "work",
    prompt: "월요일 아침 출근길 기분",
    options: [
      { label: "이번 주 할 일 목록에 은근 설렌다", side: "W" },
      { label: "벌써 금요일이 보고 싶다", side: "L" },
    ],
  },
  {
    id: 14,
    axis: "social",
    prompt: "급하게 물어볼 게 생겼다",
    options: [
      { label: "메신저로 정중하게 한 시간 주고받기", side: "S" },
      { label: "전화 1분이면 끝", side: "G" },
    ],
  },
  {
    id: 15,
    axis: "plan",
    prompt: "마트에 장 보러 간다",
    options: [
      { label: "살 것 목록을 들고 간다", side: "P" },
      { label: "눈에 띄는 대로 담는다", side: "I" },
    ],
  },
  {
    id: 16,
    axis: "work",
    prompt: "점심 먹으면서 업무 얘기가 나왔다",
    options: [
      { label: "오히려 좋아. 아이디어 나온다", side: "W" },
      { label: "점심시간엔 회사 얘기 금지!", side: "L" },
    ],
  },
  {
    id: 17,
    axis: "social",
    prompt: "회사에서 내 생일이 다가온다",
    options: [
      { label: "조용히 지나가면 좋겠다", side: "S" },
      { label: "케이크와 단체 사진은 필수", side: "G" },
    ],
  },
  {
    id: 18,
    axis: "work",
    prompt: "로또 1등에 당첨됐다",
    options: [
      { label: "그래도 일은 계속한다. 재밌으니까", side: "W" },
      { label: "다음 날 사직서 제출", side: "L" },
    ],
  },
  {
    id: 19,
    axis: "social",
    prompt: "새 프로젝트를 맡았다",
    options: [
      { label: "혼자 집중해서 끝내는 게 편하다", side: "S" },
      { label: "다 같이 화이트보드 앞에 모이자", side: "G" },
    ],
  },
  {
    id: 20,
    axis: "plan",
    prompt: "회사에 새 프로그램이 도입됐다",
    options: [
      { label: "매뉴얼부터 정독한다", side: "P" },
      { label: "일단 이것저것 눌러 본다", side: "I" },
    ],
  },
];

export const QUESTION_COUNT = QUESTIONS.length;
