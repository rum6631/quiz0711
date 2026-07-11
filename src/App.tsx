import { useState, useEffect, useRef } from 'react';

// ==========================================
// 1. 태양계 퀴즈 데이터 (초등학교 5학년 1학기 '태양계와 별' 기반 20문제)
// ==========================================
interface Question {
  id: number;
  category: string; // 행성 또는 개념명
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  hint: string;
}

const solarSystemQuestions: Question[] = [
  {
    id: 1,
    category: "태양 ☀️",
    question: "태양계 중심에 있으며, 태양계에서 유일하게 스스로 빛과 열을 내는 천체는 무엇일까요?",
    options: ["수성", "금성", "지구", "태양"],
    answer: "태양",
    explanation: "태양은 스스로 빛과 뜨거운 열을 내는 '별(항성)'이에요! 수성, 금성, 지구 같은 행성들은 스스로 빛을 내지 못하고 태양 빛을 반사해서 반짝인답니다.",
    hint: "우리가 매일 낮에 하늘에서 보는 가장 밝고 이글이글 타오르는 친구예요!"
  },
  {
    id: 2,
    category: "수성 ☄️",
    question: "태양과 가장 가까이 있고, 크기가 가장 작으며 대기가 없어서 달처럼 운석 구덩이가 가득한 행성은 무엇일까요?",
    options: ["수성", "금성", "화성", "목성"],
    answer: "수성",
    explanation: "수성은 대기(공기)가 없어서 우주를 떠돌던 돌멩이들이 그대로 충돌해 달처럼 구덩이가 아주 많아요. 낮에는 너무 뜨겁고 밤에는 얼어붙을 정도로 추워 일교차가 크답니다.",
    hint: "태양과 가장 첫 번째로 가까운 행성이에요!"
  },
  {
    id: 3,
    category: "금성 🪐",
    question: "태양계에서 가장 밝게 보이며, 두꺼운 이산화탄소 대기로 덮여 있어 열이 갇히는 온실 효과 때문에 가장 뜨거운 표면 온도를 가진 행성은 무엇일까요?",
    options: ["수성", "금성", "지구", "토성"],
    answer: "금성",
    explanation: "금성은 아름답게 반짝이지만, 두꺼운 이산화탄소 구름이 이불처럼 열을 꽉 가두고 있어서 낮밤 상관없이 항상 섭씨 450도가 넘는 태양계 최고 온도의 가마솥 행성이에요!",
    hint: "순우리말로는 '샛별'이라고 부르고, 밤하늘에서 가장 눈부시게 보여요."
  },
  {
    id: 4,
    category: "지구 🌍",
    question: "물과 대기(공기)가 풍부하게 있고, 우주에서 유일하게 다양한 생명체가 숨 쉬며 살아가고 있는 푸른 행성은 무엇일까요?",
    options: ["금성", "지구", "화성", "해왕성"],
    answer: "지구",
    explanation: "지구는 물과 공기, 그리고 알맞은 온도 덕분에 우리 인간을 포함해 동물과 식물들이 행복하게 살 수 있는 유일한 생명의 땅이자 가장 아름다운 푸른 행성이에요!",
    hint: "지금 너와 내가 퀴즈를 풀며 딛고 서 있는 바로 이곳이랍니다!"
  },
  {
    id: 5,
    category: "화성 🔴",
    question: "표면이 붉은색 녹슨 철 성분의 흙으로 덮여 있어 '붉은 행성'이라 불리며, 계절마다 변하는 하얀색 얼음과 드라이아이스 성분의 '극관'을 가진 행성은 무엇일까요?",
    options: ["지구", "화성", "목성", "토성"],
    answer: "화성",
    explanation: "화성은 땅속에 녹슨 철 성분이 아주 많아서 붉게 보여요! 남극과 북극에는 흰색 모자 같은 '극관'이 있는데, 지구처럼 자전축이 기울어져 사계절마다 극관의 크기가 변한답니다.",
    hint: "인류가 이주를 꿈꾸며 수많은 탐사 로봇(퍼시비어런스 등)을 보낸 행성이에요!"
  },
  {
    id: 6,
    category: "암석형 행성 🪨",
    question: "태양계 행성 중 표면이 단단한 암석(돌)으로 되어 있어 직접 발을 딛고 내릴 수 있는 '암석형 행성'에 해당하지 않는 행성은 무엇일까요?",
    options: ["수성", "금성", "화성", "목성"],
    answer: "목성",
    explanation: "수성, 금성, 지구, 화성은 모두 땅이 단단한 암석형 행성이지만, 목성은 기체로 이루어져 있어 표면이 없고 끝없는 구름 속으로 빠져들게 돼요!",
    hint: "목성은 딛고 서 있을 '돌로 된 땅'이 없는 기체 행성이에요."
  },
  {
    id: 7,
    category: "목성 🌀",
    question: "태양계 행성 중 가장 크기가 크고 무거우며, 표면 대기에 거대한 소용돌이인 붉은색 큰 점 '대적점(대적반)'을 가지고 있는 행성은 무엇일까요?",
    options: ["목성", "토성", "천왕성", "해왕성"],
    answer: "목성",
    explanation: "목성은 지구보다 지름이 11배나 큰 거인 행성이에요! 붉은색 큰 눈동자처럼 보이는 '대적점'은 지구보다 훨씬 거대한 우주 초대형 태풍 소용돌이랍니다.",
    hint: "태양계 행성들의 큰형님 격으로 크기가 독보적으로 거대해요."
  },
  {
    id: 8,
    category: "토성 🪐",
    question: "밀도가 매우 낮아 물에 뜰 정도로 가벼우며, 먼지와 얼음 알갱이들로 이루어진 아주 크고 화려하며 아름다운 고리를 가진 행성은 무엇일까요?",
    options: ["목성", "토성", "천왕성", "해왕성"],
    answer: "토성",
    explanation: "토성은 물보다 밀도가 가벼워 아주 큰 욕조가 있다면 둥둥 뜰 거예요! 그리고 사방으로 선명하게 펼쳐진 환상적인 고리는 아주 작고 큰 얼음 알갱이와 먼지들로 가득 차 있답니다.",
    hint: "천문학자 갈릴레이가 처음 보고 '행성에 귀가 달렸다!'라며 깜짝 놀랐던 행성이에요."
  },
  {
    id: 9,
    category: "천왕성 🧪",
    question: "자전축이 거의 90도 가까이 옆으로 완전히 누운 채 데굴데굴 구르듯 공전하며, 대기 중 메탄가스 때문에 아름다운 청록색으로 빛나는 행성은 무엇일까요?",
    options: ["토성", "천왕성", "해왕성", "금성"],
    answer: "천왕성",
    explanation: "천왕성은 자전축이 누워 있어 누운 채로 태양을 돌아요! 대기에 포함된 메탄가스가 붉은 빛을 흡수하고 푸른 빛을 반사해 신비로운 연한 청록색(에메랄드빛)을 띤답니다.",
    hint: "하늘의 왕이라는 이름을 가졌으며, 옆으로 누워서 돌고 있어요."
  },
  {
    id: 10,
    category: "해왕성 🌊",
    question: "태양계에서 가장 멀리 떨어져 있으며, 시리도록 푸른 바다색을 띠고 표면에 거대한 검은색 폭풍 소용돌이인 '대흑점'이 나타나는 행성은 무엇일까요?",
    options: ["천왕성", "해왕성", "토성", "수성"],
    answer: "해왕성",
    explanation: "해왕성은 바다의 신 넵튠에서 따온 이름처럼 짙은 파란색 행성이에요. 바람이 아주 거세게 불며 표면의 '대흑점(검은색 큰 태풍 소용돌이)'이 수시로 변한답니다.",
    hint: "태양계 여덟 형제 중 가장 마지막 끝자리에 살고 있는 얼음 가스 행성이에요!"
  },
  {
    id: 11,
    category: "기체형 행성 💨",
    question: "다음 중 가벼운 기체 성분으로 이루어져 크기가 매우 크고, 뚜렷하거나 희미한 고리를 공통적으로 가진 '기체형 행성'들만 짝지어놓은 것은 무엇일까요?",
    options: ["수성, 금성", "지구, 화성", "목성, 토성", "금성, 목성"],
    answer: "목성, 토성",
    explanation: "태양계의 바깥쪽에 있는 목성, 토성, 천왕성, 해왕성은 모두 표면이 기체나 액체 성분이라 단단하지 않고, 크기가 아주 크며 모두 고리를 가지고 있어요!",
    hint: "돌이나 땅이 없는 거대 기체 행성 2개를 골라보세요."
  },
  {
    id: 12,
    category: "거리 비교 📏",
    question: "태양에서 행성들까지의 거리를 비교할 때, 태양에서 '가장 먼 행성'부터 순서대로 바르게 나열된 것은 무엇일까요?",
    options: [
      "해왕성 - 토성 - 지구",
      "수성 - 금성 - 지구",
      "목성 - 화성 - 천왕성",
      "지구 - 화성 - 목성"
    ],
    answer: "해왕성 - 토성 - 지구",
    explanation: "태양에서 가까운 순서는 '수성-금성-지구-화성-목성-토성-천왕성-해왕성'이에요! 따라서 거꾸로 가장 먼 행성부터 나열하면 해왕성이 가장 멀고 그다음이 토성, 지구가 된답니다.",
    hint: "태양계의 제일 바깥쪽에 사는 막내들부터 집 안쪽으로 찾아 들어오는 순서예요!"
  },
  {
    id: 13,
    category: "북극성 ⭐",
    question: "언제나 북쪽 밤하늘에서 길잡이가 되어주며 사계절 동안 위치가 거의 변하지 않는 '북극성'은 어떤 별자리의 꼬리 부분에 해당할까요?",
    options: ["큰곰자리", "작은곰자리", "카시오페이아자리", "오리온자리"],
    answer: "작은곰자리",
    explanation: "북극성은 밤하늘 모든 별이 그를 중심으로 도는 중심점 역할을 해요! 바로 '작은곰자리'의 국자 손잡이 끝부분에 위치해 항상 정확한 북쪽 방식을 지켜준답니다.",
    hint: "귀여운 아기곰 모양 별자리의 꼬리 끝에 달려 있답니다."
  },
  {
    id: 14,
    category: "스스로 내는 빛 💡",
    question: "밤하늘의 '별'이 빛나는 까닭과 '행성'이 반짝이는 진짜 까닭을 바르게 설명한 것은 무엇일까요?",
    options: [
      "별은 스스로 빛을 내지만, 행성은 태양 빛을 반사해 빛난다.",
      "행성은 스스로 빛을 내지만, 별은 태양 빛을 반사한다.",
      "별과 행성 둘 다 스스로 강력한 빛을 뿜어낸다.",
      "별과 행성 모두 전혀 빛을 내지 못하고 달빛을 반사한다."
    ],
    answer: "별은 스스로 빛을 내지만, 행성은 태양 빛을 반사해 빛난다.",
    explanation: "밤하늘에 보이는 진짜 '별(항성)'은 태양처럼 스스로 엄청난 에너지를 뿜어내며 타고 있지만, 행성들은 단지 태양에서 날아온 빛을 거울처럼 튕겨내 반사해서 밝게 보이는 거랍니다!",
    hint: "스스로 빛을 내는 엔진을 가진 것은 '태양' 같은 진짜 별(항성)뿐이에요."
  },
  {
    id: 15,
    category: "길잡이 별 🧭",
    question: "봄과 여름철 북쪽 밤하늘에서 길잡이가 되는 '북극성'을 찾기 위해, 국자 모양을 한 이 별자리의 1번과 2번 별의 거리를 5배 늘려서 찾아갑니다. 이 국자 별자리는 무엇일까요?",
    options: ["카시오페이아자리", "북두칠성 (큰곰자리)", "오리온자리", "백조자리"],
    answer: "북두칠성 (큰곰자리)",
    explanation: "큰곰자리의 엉덩이와 꼬리에 해당하는 7개의 밝은 별들을 '북두칠성'이라고 불러요! 이 북두칠성 국자의 맨 끝 두 별을 이어서 거리를 5배 쭉 늘려주면 북극성을 콕 발견할 수 있어요.",
    hint: "하늘에 그려진 국자 모양의 신비로운 일곱 개의 별이에요!"
  },
  {
    id: 16,
    category: "갈릴레이의 착각 👂",
    question: "영어로 토요일을 뜻하는 'Saturday'의 어원이며, 옛날 갈릴레이가 천체망원경으로 보고 '양옆에 귀가 달렸거나 세 개가 붙어 있는 행성'이라고 기록했던 행성은?",
    options: ["목성", "토성", "금성", "천왕성"],
    answer: "토성",
    explanation: "토성의 화려한 고리는 당대의 조그마한 천체망원경 성능으로는 선명하게 보이지 않았기 때문에, 갈릴레이는 행성 좌우에 둥근 귀나 동반자가 붙어 있는 것으로 생각하고 깜짝 놀랐었대요!",
    hint: "아름다운 거대 고리가 마치 큰 귀처럼 보였나 봐요!"
  },
  {
    id: 17,
    category: "태양의 홍염 🔥",
    question: "태양 표면에서 엄청난 고온의 가스가 고리나 기둥 모양의 거대한 불꽃 형태로 우주 공간으로 솟구치는 현상을 무엇이라고 할까요?",
    options: ["태양 흑점", "코로나", "홍염 (프로미넌스)", "채층"],
    answer: "홍염 (프로미넌스)",
    explanation: "태양 표면 위로 수십만 킬로미터까지 불길이 뿜어져 오르는 거대한 고리 모양의 가스 불꽃을 '홍염'이라고 해요! 지구 크기의 수십 배나 되는 크기의 불길이 춤을 추는 것과 같답니다.",
    hint: "한자로 붉을 홍(紅), 불꽃 염(焰) 자를 써서 붉은 불꽃이란 뜻이에요!"
  },
  {
    id: 18,
    category: "태양의 흑점 ⚫",
    question: "태양 표면(광구)에 주변보다 온도가 약 2000도 정도 낮아 어두운 검은색 점으로 보이는 구역을 무엇이라고 할까요?",
    options: ["홍염", "태양 흑점", "태양 플레어", "코로나 구멍"],
    answer: "태양 흑점",
    explanation: "태양의 표면 온도는 무려 약 섭씨 6000도인데, 자기장 때문에 대류 현상이 막혀 주변보다 살짝 식어서 온도가 약 4000도 정도로 낮은 구역이 생겨요. 이곳이 우리 눈에 검은 점처럼 보이는 '흑점'이랍니다.",
    hint: "태양 얼굴에 콕 콕 박힌 검은 매력 점이에요!"
  },
  {
    id: 19,
    category: "하루가 긴 행성 ⏳",
    question: "태양계에서 크기가 가장 작고, 자전 속도가 너무나도 느려서 한 바퀴 도는 자전 주기가 지구 시간으로 약 59일이나 걸리는 행성은 무엇일까요?",
    options: ["수성", "지구", "화성", "토성"],
    answer: "수성",
    explanation: "수성은 태양을 도는 공전은 88일로 엄청 빠른데, 스스로 도는 자전은 무려 59일이나 걸려요! 그래서 수성의 낮과 밤은 무지막지하게 길어서 온도가 극단적으로 올라가고 내려간답니다.",
    hint: "달을 닮은 첫 번째 행성으로, 하루가 매우 길어요!"
  },
  {
    id: 20,
    category: "화성의 극관 ❄️",
    question: "화성의 남극과 북극에 있는 하얗게 뒤덮인 지역으로, 물 얼음과 드라이아이스로 구성되어 계절에 따라 크기가 변하는 이 구역의 명칭은 무엇일까요?",
    options: ["극관", "빙하 지대", "만년설 돔", "화산 분화구"],
    answer: "극관",
    explanation: "화성의 남극과 북극에는 얼음과 드라이아이스로 이루어진 흰색 모자 같은 '극관'이 있어요! 화성의 여름에는 뜨거운 빛에 드라이아이스가 승화하여 극관이 작아지고, 겨울이 되면 다시 자란답니다.",
    hint: "행성의 아주 추운 '극' 지방에 씌워진 '관(모자)'이라는 뜻의 낱말이에요!"
  }
];

// ==========================================
// 2. 주인공 탐험가 레벨 정보
// ==========================================
interface PlayerEvolution {
  level: number;
  title: string;
  emoji: string;
  iconClass: string;
  colorClass: string;
  bgGlow: string;
  description: string;
}

const playerEvolutions: PlayerEvolution[] = [
  {
    level: 1,
    title: "초보 탐험가 👶",
    emoji: "👶",
    iconClass: "fa-user-astronaut text-purple-400",
    colorClass: "from-purple-500 to-indigo-600",
    bgGlow: "shadow-purple-500/50 bg-purple-500/10",
    description: "이제 막 우주선에 탑승한 꿈 많은 초보자! 태양계의 기초 지식을 모으며 성장할 거야."
  },
  {
    level: 2,
    title: "별빛 기사 ⚔️",
    emoji: "⚔️",
    iconClass: "fa-user-ninja text-cyan-400",
    colorClass: "from-cyan-500 to-blue-600",
    bgGlow: "shadow-cyan-500/50 bg-cyan-500/10",
    description: "우주 성운의 에너지가 깃든 빛의 검을 장착! 행성들의 돌발 퀴즈를 돌파하기 시작했어."
  },
  {
    level: 3,
    title: "태양 수호자 🛡️",
    emoji: "🛡️",
    iconClass: "fa-user-shield text-yellow-400",
    colorClass: "from-yellow-400 to-orange-500",
    bgGlow: "shadow-yellow-500/50 bg-yellow-500/10",
    description: "태양의 불꽃 열정을 가슴에 품고, 행성들을 수호하는 아주 든든한 태양계의 영웅!"
  },
  {
    level: 4,
    title: "은하 마법사 🔮",
    emoji: "🔮",
    iconClass: "fa-wand-magic-sparkles text-pink-400",
    colorClass: "from-pink-500 to-rose-600",
    bgGlow: "shadow-pink-500/50 bg-pink-500/10",
    description: "온 은하수 별자리의 가스 구름과 원리를 조종하는 마법사! 똑똑함이 하늘을 찔러."
  },
  {
    level: 5,
    title: "우주 정복 전설 👑",
    emoji: "👑",
    iconClass: "fa-crown text-amber-400",
    colorClass: "from-amber-400 via-pink-500 to-blue-500",
    bgGlow: "shadow-amber-500/50 bg-amber-500/10 animate-pulse",
    description: "태양계의 8개 행성을 모두 제패하고, 우주의 신비를 완벽히 깨달은 역사적인 탐험의 왕!"
  }
];

// ==========================================
// 3. 우주 몬스터 단계 정보 (5문제마다 다음 몬스터 출현)
// ==========================================
interface CosmicMonster {
  name: string;
  emoji: string;
  iconClass: string;
  colorClass: string;
  bgGlow: string;
  idleDialogues: string[];
  correctDialogues: string[];
}

const cosmicMonsters: CosmicMonster[] = [
  {
    name: "별가루 먼지괴물 👾",
    emoji: "👾",
    iconClass: "fa-ghost text-violet-300",
    colorClass: "from-violet-500 to-fuchsia-600",
    bgGlow: "shadow-violet-500/30 bg-violet-500/5",
    idleDialogues: [
      "콜록콜록! 나의 우주 먼지를 마셔라!",
      "태양계에서 스스로 타는 별이 뭔지 맞힐 수 있겠어?",
      "수성은 왜 구덩이가 많을까? 흥!"
    ],
    correctDialogues: [
      "으악! 태양이 별이었다니 넘 뜨거워!",
      "수성엔 대기가 없다는 비밀을 알아버렸군!",
      "으으... 내 우주 먼지가 다 날아가잖아!"
    ]
  },
  {
    name: "이글이글 금성화염 요괴 🔥",
    emoji: "🔥",
    iconClass: "fa-fire-flame-curved text-orange-400",
    colorClass: "from-orange-500 to-red-600",
    bgGlow: "shadow-orange-500/30 bg-orange-500/5",
    idleDialogues: [
      "화끈한 나의 뜨거움을 맛보아라!",
      "지구가 왜 그렇게 특별한 거지?",
      "화성의 붉은 땅에는 무엇이 있을까?"
    ],
    correctDialogues: [
      "으아앗! 이산화탄소 대기가 열을 모은 탓이야!",
      "지구에만 물과 공기가 골고루 있다니 반칙이야!",
      "화성에 녹슨 철이 많아 붉다는 걸 어떻게 안 거야!"
    ]
  },
  {
    name: "빙글빙글 토성고리 요수 🌀",
    emoji: "🌀",
    iconClass: "fa-hurricane text-cyan-300",
    colorClass: "from-cyan-500 to-blue-600",
    bgGlow: "shadow-cyan-500/30 bg-cyan-500/5",
    idleDialogues: [
      "내 은빛 고리 속에 빠져서 길을 잃어라!",
      "목성의 눈알처럼 생긴 대적점 무섭지?",
      "천왕성이 왜 청록색인지 말해봐!"
    ],
    correctDialogues: [
      "꾸엑! 토성 고리가 고작 얼음이랑 먼지였다니!",
      "목성의 대적점이 가스 태풍이라니 말도 안 돼!",
      "천왕성 메탄가스 때문에 청록색인 걸 들켰군!"
    ]
  },
  {
    name: "은하수 블랙홀 대마왕 👽",
    emoji: "👽",
    iconClass: "fa-brain text-rose-400",
    colorClass: "from-rose-500 via-indigo-600 to-purple-800",
    bgGlow: "shadow-rose-500/30 bg-rose-500/5",
    idleDialogues: [
      "모든 지식을 다 빨아들이는 블랙홀이다!",
      "밤하늘에서 길을 잃게 북극성을 숨기겠다!",
      "태양계의 끝, 나의 어둠을 견뎌라!"
    ],
    correctDialogues: [
      "끄악! 북두칠성 5배 연장선은 블랙홀도 피하네!",
      "홍염의 고리 불꽃 폭발 공격이 실패하다니!",
      "흑점이 온도가 낮아 어두운 줄까지 꿰뚫어 보다니!"
    ]
  }
];

export default function App() {
  // ==========================================
  // 4. 상태 변수 선언
  // ==========================================
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'ending'>('intro');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [incorrectCount, setIncorrectCount] = useState<number>(0);
  const [incorrectList, setIncorrectList] = useState<Question[]>([]);
  
  // 몬스터 관련 상태
  const [monsterHp, setMonsterHp] = useState<number>(100);
  const [monsterState, setMonsterState] = useState<'idle' | 'hit' | 'defeated'>('idle');
  const [monsterQuote, setMonsterQuote] = useState<string>("");

  // 플레이어 관련 상태
  const [playerState, setPlayerState] = useState<'idle' | 'attack' | 'levelup'>('idle');
  const [playerLvl, setPlayerLvl] = useState<number>(1);

  // 팝업/모달 관리
  const [showWrongModal, setShowWrongModal] = useState<boolean>(false);
  const [wrongModalContent, setWrongModalContent] = useState<Question | null>(null);
  
  const [showEvolutionModal, setShowEvolutionModal] = useState<boolean>(false);
  const [evolutionModalContent, setEvolutionModalContent] = useState<PlayerEvolution | null>(null);

  const [showHint, setShowHint] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // 사운드 토글
  const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);

  // 별자리 배경 생성
  const [stars, setStars] = useState<{ id: number; size: string; left: string; top: string; delay: string }[]>([]);
  useEffect(() => {
    const starArray = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      size: `${Math.random() * 4 + 1}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
    }));
    setStars(starArray);
  }, []);

  // 오디오 Ref 관리
  const bgmIntervalRef = useRef<any>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const currentQuestion = solarSystemQuestions[currentIdx];
  const currentMonsterIdx = Math.min(3, Math.floor(currentIdx / 5));
  const currentMonster = cosmicMonsters[currentMonsterIdx];
  const currentPlayer = playerEvolutions[playerLvl - 1];

  // 몬스터 대사 자동 변경 효과
  useEffect(() => {
    if (gameState === 'playing' && currentMonster) {
      // 대기 대사 중 랜덤 선정
      const quotes = currentMonster.idleDialogues;
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setMonsterQuote(randomQuote);
    }
  }, [currentIdx, gameState]);

  // ==========================================
  // 5. 8비트 레트로 신디사이저 사운드 함수
  // ==========================================
  const playSfx = (type: 'correct' | 'wrong' | 'levelup' | 'click' | 'boss' | 'complete') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;

      if (type === 'correct') {
        // 도약 맑은 소리 (솔 -> 도↑)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        
        osc.frequency.setValueAtTime(392, now); // G4
        gain.gain.setValueAtTime(0.08, now);
        osc.start();
        
        osc.frequency.setValueAtTime(523.25, now + 0.12); // C5
        gain.gain.setValueAtTime(0.08, now + 0.12);
        
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.stop(now + 0.42);
      } else if (type === 'wrong') {
        // 비웃는 삑- 오르골톤 (파 -> 레↓)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        
        osc.frequency.setValueAtTime(293.66, now); // D4
        gain.gain.setValueAtTime(0.1, now);
        osc.start();
        
        osc.frequency.setValueAtTime(220, now + 0.15); // A3
        
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.stop(now + 0.48);
      } else if (type === 'levelup') {
        // 아르페지오 환상의 상승 (도-미-솔-도)
        const notes = [261.63, 329.63, 392.00, 523.25];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.06, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
          
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.3);
        });
      } else if (type === 'click') {
        // 경쾌한 포인터 클릭음
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        
        osc.frequency.setValueAtTime(600, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start();
        osc.stop(now + 0.1);
      } else if (type === 'boss') {
        // 웅장한 보스 격파 폭파 소리
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.6);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        
        osc.start();
        osc.stop(now + 0.65);
      } else if (type === 'complete') {
        // 엄청나게 화려한 대엔딩 팡파르
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(0.04, now + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.5);
          
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.6);
        });
      }
    } catch (e) {
      console.log("Audio not supported or waiting for first interaction", e);
    }
  };

  // ==========================================
  // 6. 앰비언트 우주 배경음악 (BGM) 제어
  // ==========================================
  const startBgm = () => {
    if (isBgmPlaying) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      setIsBgmPlaying(true);
      
      let step = 0;
      // 신비로운 우주 파스텔 아르페지오 (Cmaj9 -> Am9 -> Fmaj9 -> G6)
      const notes = [
        [261.63, 329.63, 392.00, 493.88], // C, E, G, B
        [220.00, 261.63, 329.63, 392.00], // A, C, E, G
        [174.61, 218.27, 261.63, 329.63], // F, A, C, E
        [196.00, 246.94, 293.66, 392.00]  // G, B, D, G
      ];

      bgmIntervalRef.current = setInterval(() => {
        if (!ctx) return;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        const chordIdx = Math.floor(step / 4) % notes.length;
        const noteIdx = step % 4;
        const freq = notes[chordIdx][noteIdx];
        
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine'; // 맑고 부드러운 오르골 사인파
        osc.frequency.setValueAtTime(freq * 1.5, ctx.currentTime); // 주파수를 올려 더 앙증맞은 우주 오르골 소리로
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.012, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
        
        osc.start();
        osc.stop(ctx.currentTime + 1.3);
        
        step++;
      }, 1500);
    } catch (e) {
      console.error("BGM init failed:", e);
    }
  };

  const stopBgm = () => {
    if (bgmIntervalRef.current) {
      clearInterval(bgmIntervalRef.current);
      bgmIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setIsBgmPlaying(false);
  };

  const handleBgmToggle = () => {
    playSfx('click');
    if (isBgmPlaying) {
      stopBgm();
    } else {
      startBgm();
    }
  };

  // 컴포넌트 언마운트 시 BGM 클린업
  useEffect(() => {
    return () => {
      if (bgmIntervalRef.current) clearInterval(bgmIntervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // ==========================================
  // 7. 게임 메커니즘 핸들러
  // ==========================================
  
  // 게임 시작
  const handleStartGame = () => {
    playSfx('click');
    // 브라우저 오디오 권한을 얻기 위해 첫 클릭에서 오디오 활성화
    startBgm();
    setGameState('playing');
    setCurrentIdx(0);
    setScore(0);
    setIncorrectCount(0);
    setIncorrectList([]);
    setMonsterHp(100);
    setPlayerLvl(1);
    setSelectedOption(null);
    setShowHint(false);
  };

  // 보기 선택 및 정오답 체크
  const handleOptionSelect = (option: string) => {
    if (selectedOption !== null) return; // 이미 체크 중이면 무시
    setSelectedOption(option);

    if (option === currentQuestion.answer) {
      // 1) 정답 상황!
      playSfx('correct');
      setPlayerState('attack');
      setMonsterState('hit');
      
      // 스코어 증가
      const nextScore = score + 5;
      setScore(nextScore);

      // 몬스터 체력 감소 (각 문제당 20씩 감소, 5문제 맞힐 때마다 처치)
      const nextMonsterHp = monsterHp - 20;
      setMonsterHp(nextMonsterHp);

      // 몬스터 정답 비명 대사 출력
      const correctQuotes = currentMonster.correctDialogues;
      const randomCQuote = correctQuotes[Math.floor(Math.random() * correctQuotes.length)];
      setMonsterQuote(`💥 ${randomCQuote}`);

      // 시간 지연 후 처리 (애니메이션 효과)
      setTimeout(() => {
        setPlayerState('idle');
        setMonsterState('idle');
        setSelectedOption(null);
        setShowHint(false);

        // 몬스터가 완전히 쓰러진 경우 (5문제 해결)
        let isMonsterDefeated = false;
        if (nextMonsterHp <= 0) {
          playSfx('boss');
          isMonsterDefeated = true;
          // 다음 문제로 넘어갈 때 몬스터 HP 100으로 리셋됨 (마지막 제외)
          if (currentIdx < 19) {
            setMonsterHp(100);
          }
        }

        // 주인공 진화 조건 체크 (4문제를 맞힐 때마다 레벨업/진화!)
        // 맞힌 총 문제 수는 (nextScore / 5)개입니다.
        const totalCorrectCount = Math.floor(nextScore / 5);
        const nextLevel = Math.min(5, Math.floor(totalCorrectCount / 4) + 1);
        
        let didEvolve = false;
        if (nextLevel > playerLvl) {
          didEvolve = true;
          setPlayerLvl(nextLevel);
          setPlayerState('levelup');
          playSfx('levelup');
          setEvolutionModalContent(playerEvolutions[nextLevel - 1]);
          setShowEvolutionModal(true);
        }

        // 마지막 20번 문제인 경우 엔딩으로!
        if (currentIdx >= 19) {
          setTimeout(() => {
            playSfx('complete');
            setGameState('ending');
          }, 600);
        } else {
          // 다음 문제로 이동
          setCurrentIdx(prev => prev + 1);
        }
      }, 1800);

    } else {
      // 2) 오답 상황!
      playSfx('wrong');
      setIncorrectCount(prev => prev + 1);
      
      // 오답 목록에 추가 (중복 방지)
      if (!incorrectList.some(q => q.id === currentQuestion.id)) {
        setIncorrectList(prev => [...prev, currentQuestion]);
      }

      // 오답 모달 오픈
      setTimeout(() => {
        setWrongModalContent(currentQuestion);
        setShowWrongModal(true);
      }, 600);
    }
  };

  // 오답 모달 닫고 다시 풀기
  const handleRetryQuestion = () => {
    playSfx('click');
    setShowWrongModal(false);
    setSelectedOption(null);
  };

  // 게임 리셋 및 다시 플레이
  const handleRestart = () => {
    playSfx('click');
    setGameState('intro');
  };

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-between relative px-4 py-4 sm:py-6 overflow-y-auto">
      
      {/* 🌌 신비로운 움직이는 우주 파스텔 배경 요소 */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* 네온 행성 가스 */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-900/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-900/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-900/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
        
        {/* Dynamic Stars from Design HTML theme */}
        {stars.map(star => (
          <div
            key={star.id}
            className="star absolute bg-white rounded-full animate-twinkle"
            style={{
              width: star.size,
              height: star.size,
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
          />
        ))}

        {/* 밤하늘 총총 뜨는 반짝이 별 데코 */}
        <div className="absolute top-12 right-1/4 text-yellow-300/40 text-sm animate-twinkle"><i className="fa-solid fa-star"></i></div>
        <div className="absolute top-1/3 left-1/10 text-white/50 text-xs animate-twinkle" style={{ animationDelay: '1s' }}><i className="fa-solid fa-star"></i></div>
        <div className="absolute bottom-1/3 right-1/12 text-pink-300/40 text-lg animate-twinkle" style={{ animationDelay: '2.5s' }}><i className="fa-solid fa-star-of-david"></i></div>
        <div className="absolute bottom-12 left-1/5 text-cyan-200/50 text-sm animate-twinkle" style={{ animationDelay: '0.5s' }}><i className="fa-solid fa-star"></i></div>
        <div className="absolute top-5 left-1/2 text-white/30 text-xl animate-float"><i className="fa-solid fa-user-astronaut"></i></div>
        <div className="absolute bottom-10 left-10 text-white/20 text-4xl rotate-12 animate-float-reverse"><i className="fa-solid fa-rocket"></i></div>
      </div>

      {/* ==========================================
          Header - 타이틀 & BGM 토글
          ========================================== */}
      <header className="w-full max-w-4xl flex items-center justify-between z-10 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border-2 border-white/20 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-pink-500 to-indigo-500 w-10 h-10 rounded-full flex items-center justify-center shadow-md animate-float">
            <i className="fa-solid fa-user-astronaut text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-jua text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-cyan-300 tracking-wide">
              태양계 탐험 RPG 퀴즈
            </h1>
            <p className="text-[11px] sm:text-xs text-blue-100/80 tracking-wide">초등 5학년 과학 별자리 & 행성 마스터</p>
          </div>
        </div>

        {/* 사운드 토글 버튼 */}
        <button
          onClick={handleBgmToggle}
          id="bgm_toggle_btn"
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-jua text-xs transition-all duration-300 border-2 cursor-pointer ${
            isBgmPlaying 
              ? 'bg-pink-500/20 text-pink-300 border-pink-400/40 shadow-md' 
              : 'bg-white/5 text-blue-200 border-white/10 hover:bg-white/10'
          }`}
        >
          <i className={`fa-solid ${isBgmPlaying ? 'fa-volume-high' : 'fa-volume-xmark'} text-sm`}></i>
          <span>{isBgmPlaying ? "우주 음악 ON" : "음악 켜기"}</span>
        </button>
      </header>

      {/* ==========================================
          [SCENE 1]: INTRO / START SCREEN
          ========================================== */}
      {gameState === 'intro' && (
        <main className="w-full max-w-3xl flex-1 flex flex-col items-center justify-center z-10 py-4 sm:py-6 md:py-8 animate-slideup" id="intro_container">
          <div className="text-center relative">
            {/* 귀여운 중앙 로고 배너 */}
            <div className="relative mb-4 sm:mb-6">
              <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 bg-gradient-to-tr from-yellow-400 via-orange-500 to-pink-500 rounded-full mx-auto flex items-center justify-center animate-glow shadow-2xl">
                <i className="fa-solid fa-sun text-white text-5xl sm:text-6xl md:text-7xl animate-spin-slow" style={{ animationDuration: '20s' }}></i>
              </div>
              {/* 위성 궤도 데코 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 border border-dashed border-cyan-400/50 rounded-full animate-spin-slow pointer-events-none" style={{ animationDuration: '10s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-300 rounded-full shadow-glow"></div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-32 border border-indigo-400/30 rounded-full rotate-12 pointer-events-none">
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-5 h-5 bg-pink-400 rounded-full shadow-glow"></div>
              </div>
            </div>

            <span className="bg-pink-500/20 border border-pink-400/30 text-pink-300 px-4 py-1 rounded-full text-sm font-jua uppercase tracking-widest animate-pulse">
              🚀 초등학교 과학 필수 단원!
            </span>
            
            <h2 className="text-4xl sm:text-5xl font-jua mt-4 leading-tight text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
              태양계 행성 대탐험<br />
              <span className="text-yellow-300">RPG 진화 퀴즈</span>
            </h2>
 
            <p className="mt-4 text-sm sm:text-base text-blue-100 max-w-md mx-auto leading-relaxed bg-white/10 backdrop-blur-md p-5 rounded-3xl border-2 border-white/20 shadow-xl">
              안녕, 미래의 멋진 우주 비행사 친구! 👨‍🚀<br />
              태양계의 비밀을 간직한 <b>20개의 퀴즈</b>를 맞히고,<br />
              우주 몬스터들을 물리쳐 <b>전설의 등급👑</b>으로 진화해 봐!
            </p>
          </div>
 
          {/* 혜택 3가지 설명 카드 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full text-slate-100">
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 p-4 rounded-3xl text-center shadow-lg hover:scale-102 transition-all duration-300">
              <div className="w-10 h-10 bg-purple-500/20 text-purple-300 rounded-full flex items-center justify-center mx-auto mb-2 text-lg">
                <i className="fa-solid fa-dna"></i>
              </div>
              <h3 className="font-jua text-sm text-purple-200">주인공 5단계 진화</h3>
              <p className="text-xs text-indigo-100/80 mt-1">4문제를 맞힐 때마다 초보 탐험가에서 우주 전설로 진화해요!</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 p-4 rounded-3xl text-center shadow-lg hover:scale-102 transition-all duration-300">
              <div className="w-10 h-10 bg-orange-500/20 text-orange-300 rounded-full flex items-center justify-center mx-auto mb-2 text-lg">
                <i className="fa-solid fa-gamepad"></i>
              </div>
              <h3 className="font-jua text-sm text-orange-200">몬스터 토벌</h3>
              <p className="text-xs text-indigo-100/80 mt-1">행성을 정복한 우주 악당들을 퀴즈 정답으로 물리쳐요!</p>
            </div>
 
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 p-4 rounded-3xl text-center shadow-lg hover:scale-102 transition-all duration-300">
              <div className="w-10 h-10 bg-cyan-500/20 text-cyan-300 rounded-full flex items-center justify-center mx-auto mb-2 text-lg">
                <i className="fa-solid fa-heart-pulse"></i>
              </div>
              <h3 className="font-jua text-sm text-cyan-200">오답도 성장 기회</h3>
              <p className="text-xs text-indigo-100/80 mt-1">틀려도 걱정마세요! 박사님의 비법 설명을 통해 다시 도전!</p>
            </div>
          </div>
 
          <button
            onClick={handleStartGame}
            id="start_btn"
            className="mt-10 bg-yellow-400 text-slate-900 font-jua text-2xl px-12 py-4 rounded-full shadow-[0_8px_0_#d97706] hover:bg-yellow-350 active:translate-y-1 active:shadow-[0_4px_0_#d97706] transition-all duration-150 cursor-pointer animate-bounce"
          >
            우주 탐험선 출발하기 🚀
          </button>
        </main>
      )}

      {/* ==========================================
          [SCENE 2]: MAIN PLAYING GAME SCREEN
          ========================================== */}
      {gameState === 'playing' && (
        <main className="w-full max-w-4xl flex-1 flex flex-col z-10 mt-2 sm:mt-4" id="game_container">
          
          {/* 궤도 전진 맵 배너 */}
          <div className="bg-indigo-950/80 border border-indigo-500/30 p-4 rounded-3xl shadow-xl mb-4">
            <div className="flex items-center justify-between text-xs sm:text-sm font-jua text-indigo-200 px-1 mb-2">
              <span className="flex items-center gap-1.5"><i className="fa-solid fa-map-location-dot text-pink-400"></i> 은하수 탐험 지도</span>
              <span>진행도: <b className="text-yellow-300 font-bold text-sm sm:text-base">{currentIdx + 1}</b> / 20</span>
            </div>
            {/* 20단계 궤도선과 우주선 움직임 */}
            <div className="relative w-full h-4 bg-indigo-900/70 rounded-full flex items-center px-1 border border-indigo-500/10 overflow-visible">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-full transition-all duration-500 shadow-glow"
                style={{ width: `${((currentIdx + 1) / 20) * 100}%` }}
              ></div>
              {/* 우주선 포인터 */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-pink-500 border-2 border-white rounded-full flex items-center justify-center shadow-lg transition-all duration-500 z-10 text-xs animate-pulse"
                style={{ left: `calc(${((currentIdx + 1) / 20) * 100}% - 16px)` }}
              >
                🚀
              </div>
              
              {/* 중간 이정표 행성 아이콘들 */}
              <div className="absolute inset-0 flex justify-between px-3 pointer-events-none items-center text-[9px] text-white/30 font-jua">
                <span>시작</span>
                <span>Lv.2</span>
                <span>Lv.3</span>
                <span>Lv.4</span>
                <span>보스</span>
              </div>
            </div>
          </div>

          {/* 대결 격투 보드 (Bento Grid with Glowing VS Badge) */}
          <div className="relative mb-6 sm:mb-8 w-full">
            {/* 중간 화려한 VS 네온 데코 배지 */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none hidden sm:flex items-center justify-center">
              <div className="w-14 h-14 bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.8)] border-4 border-white animate-pulse">
                <span className="font-jua text-white text-xl italic font-black tracking-widest">VS</span>
              </div>
              <div className="absolute -inset-2 rounded-full bg-pink-500/30 filter blur-md animate-ping"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {/* 🛡️ 좌측: 주인공 정보 카드 */}
              <div className={`bg-gradient-to-b from-slate-900/95 to-slate-950/98 rounded-3xl p-5 sm:p-6 border-4 border-cyan-400/80 relative character-bob shadow-[0_0_25px_rgba(34,211,238,0.25)] flex flex-col justify-between transition-all duration-500 overflow-hidden`}>
                
                {/* 우주 은하수 오버레이 가스 */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute left-4 top-4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-ping"></div>

                {/* 레벨업 이펙트 광채 */}
                {playerState === 'levelup' && (
                  <div className="absolute inset-0 bg-yellow-400/20 backdrop-blur-sm z-10 flex items-center justify-center animate-pulse">
                    <div className="text-center font-jua text-yellow-300 text-3xl font-black drop-shadow-[0_4px_12px_rgba(234,179,8,0.8)] animate-bounce">
                      💫 LEVEL UP! 💫
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2.5">
                  <span className="text-xs font-jua bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-3.5 py-1 rounded-full text-cyan-300 border border-cyan-400/30 flex items-center gap-1.5 shadow-sm">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></span>
                    나의 아스트로 프로필
                  </span>
                  <span className="text-xs font-jua text-yellow-300 flex items-center gap-1.5 bg-yellow-500/15 px-3 py-1 rounded-full border border-yellow-400/30 shadow-[0_0_10px_rgba(234,179,8,0.15)]">
                    <i className="fa-solid fa-trophy text-xs text-yellow-400 animate-bounce"></i> {score}점
                  </span>
                </div>

                <div className="flex items-center gap-4 py-2 z-10">
                  {/* 등급별 화려한 캐릭터 아이콘 */}
                  <div className="relative">
                    <div className={`w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-tr ${currentPlayer.colorClass} p-1 flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.5)]`}>
                      <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center relative overflow-hidden">
                        {/* 내부 광채 효과 */}
                        <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent"></div>
                        <i className={`fa-solid ${currentPlayer.iconClass} text-3xl sm:text-4xl text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]`}></i>
                        <span className="absolute bottom-1 right-1 text-sm sm:text-base">{currentPlayer.emoji}</span>
                      </div>
                    </div>
                    {/* 영웅의 활기찬 아우라 */}
                    <div className={`absolute -inset-1.5 rounded-2xl filter blur-md opacity-70 -z-10 bg-gradient-to-tr ${currentPlayer.colorClass} animate-pulse`}></div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base sm:text-lg font-jua text-white drop-shadow-md">{currentPlayer.title}</span>
                      <span className="text-xs bg-cyan-500 text-slate-950 px-1.5 py-0.5 rounded font-bold font-jua">Lv.{currentPlayer.level}</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-cyan-200/90 mt-1.5 leading-relaxed line-clamp-2">
                      {currentPlayer.description}
                    </p>
                  </div>
                </div>

                {/* 주인공 경험치(EXP) 게이지 */}
                <div className="mt-4 pt-2 border-t border-white/5">
                  <div className="flex justify-between text-xs font-jua text-cyan-300 mb-1.5">
                    <span className="flex items-center gap-1"><i className="fa-solid fa-sparkles text-cyan-400"></i> 진화 경험치 (EXP)</span>
                    <span className="bg-cyan-500/10 px-1.5 py-0.5 rounded text-[11px]">{((score % 20) / 20) * 100}%</span>
                  </div>
                  <div className="h-4 bg-slate-950 rounded-full overflow-hidden border border-cyan-400/30 p-[3px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 transition-all duration-700 shadow-[0_0_10px_rgba(6,182,212,0.8)] relative"
                      style={{ width: `${((score % 20) / 20) * 100}%` }}
                    >
                      {/* 빛나는 펄스 이펙트 바 */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse"></div>
                    </div>
                  </div>
                  <div className="text-[10px] text-cyan-300/60 mt-1.5 text-right flex items-center justify-end gap-1 font-jua">
                    <span>다음 등급까지 딱 <b>{4 - ((score / 5) % 4)}문제</b>!</span>
                    <i className="fa-solid fa-angle-right text-[8px]"></i>
                  </div>
                </div>
              </div>

              {/* 👾 우측: 몬스터 정보 카드 */}
              <div className={`bg-gradient-to-b from-slate-900/95 to-slate-950/98 rounded-3xl p-5 sm:p-6 border-4 border-rose-500/80 relative shadow-[0_0_25px_rgba(244,63,94,0.25)] flex flex-col justify-between transition-all duration-500 overflow-hidden ${monsterState === 'hit' ? 'animate-shake' : ''}`}>
                
                {/* 몬스터 피격 적색 가스 오버레이 */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-rose-600/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute right-4 top-4 w-1.5 h-1.5 bg-rose-400 rounded-full animate-ping"></div>

                <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2.5">
                  <span className="text-xs font-jua bg-gradient-to-r from-rose-500/20 to-red-500/20 px-3.5 py-1 rounded-full text-rose-300 border border-rose-500/30 flex items-center gap-1.5 shadow-sm">
                    <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
                    현상 수배 빌런 등장
                  </span>
                  <span className="text-xs font-jua text-rose-400 flex items-center gap-1.5 bg-rose-500/15 px-3 py-1 rounded-full border border-rose-500/30">
                    <i className="fa-solid fa-skull text-xs text-rose-500 animate-pulse"></i> 오답 횟수: {incorrectCount}회
                  </span>
                </div>

                <div className="flex items-center gap-4 py-2 z-10">
                  {/* 몬스터 아이콘 */}
                  <div className="relative">
                    <div className={`w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-tr ${currentMonster.colorClass} p-1 flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.5)]`}>
                      <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent"></div>
                        <i className={`fa-solid ${currentMonster.iconClass} text-3xl sm:text-4xl text-white drop-shadow-[0_2px_8px_rgba(255,0,0,0.4)]`}></i>
                        <span className="absolute bottom-1 right-1 text-sm sm:text-base">{currentMonster.emoji}</span>
                      </div>
                    </div>
                    {/* 몬스터의 붉은 아우라 */}
                    <div className={`absolute -inset-1.5 rounded-2xl filter blur-md opacity-70 -z-10 bg-gradient-to-tr ${currentMonster.colorClass} animate-pulse`}></div>
                    {/* 피격 데미지 링 */}
                    {monsterState === 'hit' && (
                      <div className="absolute -inset-3 rounded-2xl bg-rose-500/60 filter blur-sm animate-ping"></div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base sm:text-lg font-jua text-white drop-shadow-md">{currentMonster.name}</span>
                      <span className="text-xs bg-rose-500 text-slate-950 px-1.5 py-0.5 rounded font-bold font-jua">보스 HP {monsterHp}%</span>
                    </div>
                    {/* 몬스터의 코믹 장난꾸러기 대사창 */}
                    <div className="bg-slate-950/90 border border-rose-500/30 rounded-2xl px-3.5 py-2 mt-2 relative text-xs text-rose-200 shadow-md">
                      <div className="absolute left-3.5 -top-1.5 w-2.5 h-2.5 bg-slate-950 border-l border-t border-rose-500/30 rotate-45"></div>
                      <p className="font-gaegu leading-tight text-xs sm:text-sm tracking-wide">
                        <i className="fa-solid fa-quote-left text-[8px] text-rose-400 mr-1"></i>
                        {monsterQuote || "키키킼! 덤벼라 우주 애송이!"}
                        <i className="fa-solid fa-quote-right text-[8px] text-rose-400 ml-1"></i>
                      </p>
                    </div>
                  </div>
                </div>

                {/* 몬스터 HP 게이지 */}
                <div className="mt-4 pt-2 border-t border-white/5">
                  <div className="flex justify-between text-xs font-jua text-rose-300 mb-1.5">
                    <span className="flex items-center gap-1"><i className="fa-solid fa-heart-pulse text-rose-400"></i> 빌런 체력 (HP)</span>
                    <span className="bg-rose-500/10 px-1.5 py-0.5 rounded text-[11px]">{monsterHp}%</span>
                  </div>
                  <div className="h-4 bg-slate-950 rounded-full overflow-hidden border border-rose-500/30 p-[3px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(244,63,94,0.8)] relative ${monsterHp <= 40 ? 'bg-gradient-to-r from-red-600 via-rose-500 to-pink-500' : 'bg-gradient-to-r from-rose-500 to-red-500'}`}
                      style={{ width: `${monsterHp}%` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                    </div>
                  </div>
                  <div className="text-[10px] text-rose-400/60 mt-1.5 text-right flex items-center justify-end gap-1 font-jua">
                    <span>데미지를 입혀 보스를 제압하세요!</span>
                    <i className="fa-solid fa-fire text-[9px] text-rose-500"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 📝 중앙: 큼직하고 둥글둥글한 퀴즈 칠판 보드 */}
          {/* 📝 중앙: 큼직하고 둥글둥글한 퀴즈 칠판 보드 (Artistic Whiteboard Theme) */}
          <section className="bg-white rounded-3xl sm:rounded-[40px] p-4 sm:p-6 md:p-8 flex-1 flex flex-col justify-between shadow-2xl relative border-b-4 sm:border-b-8 border-gray-300 text-slate-800" id="question_board">
            
            {/* 문제 번호 및 카테고리 배지 */}
            <div className="flex items-center justify-between mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-1.5 rounded-full text-xs sm:text-sm font-jua text-white shadow-md">
                Q.{currentIdx + 1} 단원: {currentQuestion.category}
              </span>
              
              {/* 힌트 토글 버튼 */}
              <button
                onClick={() => { playSfx('click'); setShowHint(prev => !prev); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-jua text-xs transition-all duration-300 border ${
                  showHint 
                    ? 'bg-amber-400 text-amber-950 border-amber-300 font-bold shadow-md' 
                    : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <i className="fa-solid fa-lightbulb"></i>
                <span>{showHint ? "힌트 끄기" : "힌트 보기"}</span>
              </button>
            </div>

            {/* 힌트 박스 (노출 시) */}
            {showHint && (
              <div className="bg-amber-50 border-2 border-dashed border-amber-300/60 p-3 rounded-2xl mb-4 animate-popin text-xs sm:text-sm text-amber-900 leading-relaxed flex items-start gap-2 shadow-sm">
                <span className="text-lg">💡</span>
                <p><b>우주 비행사 힌트:</b> {currentQuestion.hint}</p>
              </div>
            )}

            {/* 실제 퀴즈 질문 본문 */}
            <div className="my-2 sm:my-4 md:my-6 text-center px-2 md:px-12">
              <h3 className="text-lg sm:text-xl md:text-2xl font-jua text-slate-800 leading-relaxed drop-shadow-sm">
                {currentQuestion.question}
              </h3>
            </div>

            {/* 4지선다형 보기 버튼 리스트 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4 md:mt-6 px-2 md:px-12 w-full">
              {currentQuestion.options.map((option, idx) => {
                // 파스텔 4색 및 3D 섀도우 배정
                const pastelStyles = [
                  "bg-amber-400 text-amber-950 shadow-[0_6px_0_#d97706] hover:bg-amber-350 border border-amber-300/30",
                  "bg-sky-400 text-sky-950 shadow-[0_6px_0_#0284c7] hover:bg-sky-350 border border-sky-300/30",
                  "bg-emerald-400 text-emerald-950 shadow-[0_6px_0_#059669] hover:bg-emerald-350 border border-emerald-300/30",
                  "bg-indigo-400 text-white shadow-[0_6px_0_#4f46e5] hover:bg-indigo-350 border border-indigo-300/30"
                ];
                
                // 알파벳 버블 넘버링
                const numbers = ["①", "②", "③", "④"];

                // 정답 체크 중 일 때의 스타일링
                let checkStyle = pastelStyles[idx];
                if (selectedOption !== null) {
                  if (option === currentQuestion.answer) {
                    checkStyle = "bg-green-500 text-white shadow-[0_6px_0_#15803d] border-green-300 scale-102 font-bold";
                  } else if (option === selectedOption) {
                    checkStyle = "bg-red-500 text-white shadow-[0_6px_0_#b91c1c] border-red-300 scale-98";
                  } else {
                    checkStyle = "opacity-30 border-gray-200 bg-gray-100 text-gray-400 shadow-none pointer-events-none";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedOption !== null}
                    onClick={() => handleOptionSelect(option)}
                    className={`btn-choice w-full text-left p-4 rounded-2xl transition-all duration-200 flex items-center gap-3 text-sm sm:text-base md:text-lg font-jua cursor-pointer ${checkStyle}`}
                  >
                    <span className="w-8 h-8 rounded-full bg-white/40 border border-black/10 flex items-center justify-center font-bold text-slate-900 flex-shrink-0 text-xs sm:text-sm shadow-inner">
                      {numbers[idx]}
                    </span>
                    <span className="flex-1 leading-snug">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* 정답 리액션 피드백 안내 한 줄 */}
            {selectedOption !== null && (
              <div className="text-center mt-6 text-xs sm:text-sm font-jua animate-pulse">
                {selectedOption === currentQuestion.answer ? (
                  <span className="text-green-600"><i className="fa-solid fa-circle-check"></i> 와우! 정답이에요! 몬스터에게 <b>HP -20</b> 데미지를 줍니다!</span>
                ) : (
                  <span className="text-red-500"><i className="fa-solid fa-triangle-exclamation"></i> 아쉬워요! 오답노트를 보고 다시 힘내요!</span>
                )}
              </div>
            )}
          </section>
        </main>
      )}

      {/* ==========================================
          [SCENE 3]: ENDING SCENE (ALL CLEAR)
          ========================================== */}
      {gameState === 'ending' && (
        <main className="w-full max-w-2xl flex-1 flex flex-col items-center justify-center z-10 py-8 animate-popin text-center" id="ending_container">
          
          {/* 우주 폭죽 아이콘 연출 */}
          <div className="relative mb-6">
            <div className="w-32 h-32 bg-gradient-to-tr from-yellow-300 via-pink-500 to-indigo-500 rounded-full mx-auto flex items-center justify-center shadow-2xl animate-glow">
              <i className="fa-solid fa-trophy text-white text-6xl animate-bounce"></i>
            </div>
            {/* 주변 폭죽 효과 */}
            <div className="absolute top-0 left-0 text-yellow-400 text-xl animate-float"><i className="fa-solid fa-wand-magic-sparkles"></i></div>
            <div className="absolute top-1/2 -right-4 text-pink-400 text-2xl animate-float-reverse"><i className="fa-solid fa-gift"></i></div>
            <div className="absolute -bottom-2 -left-4 text-cyan-400 text-xl animate-float"><i className="fa-solid fa-clover"></i></div>
            <div className="absolute -top-4 -right-2 text-yellow-300 text-lg animate-twinkle"><i className="fa-solid fa-sparkles"></i></div>
          </div>

          <span className="bg-yellow-400/20 border border-yellow-300/40 text-yellow-300 px-6 py-2 rounded-full text-base font-jua tracking-widest animate-pulse">
            🪐 태양계 8개 행성 완전 제패! 🪐
          </span>

          <h2 className="text-4xl sm:text-5xl font-jua mt-4 text-white leading-tight">
            우주 수호자 탄생!<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-cyan-300">
              탐험 RPG 완벽 클리어
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-indigo-100 max-w-md mx-auto leading-relaxed bg-indigo-950/60 p-4 rounded-3xl border border-indigo-500/20 shadow-md">
            대단해요 친구! 20개의 태양계 퀴즈를 모두 뚫고<br />
            무시무시한 우주 몬스터들을 완벽히 정복하여<br />
            우주의 평화를 영웅처럼 지켜냈습니다! 👨‍🚀✨
          </p>

          {/* 최종 성적 보고서 */}
          <div className="bg-indigo-900/50 border border-indigo-400/30 p-6 rounded-3xl w-full max-w-md mt-6 shadow-xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 text-white/5 text-9xl pointer-events-none"><i className="fa-solid fa-award"></i></div>
            
            <h3 className="font-jua text-lg text-yellow-300 border-b border-indigo-500/20 pb-2 mb-4">
              🎖️ 탐험 기록 및 성적표
            </h3>
            
            <div className="space-y-3 font-jua text-sm sm:text-base text-indigo-100">
              <div className="flex justify-between items-center bg-indigo-950/60 px-4 py-2 rounded-xl">
                <span>최종 달성 등급</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-400 text-base sm:text-lg">
                  Lv.5 우주 정복 전설 👑
                </span>
              </div>
              <div className="flex justify-between items-center bg-indigo-950/60 px-4 py-2 rounded-xl">
                <span>획득한 점수</span>
                <span className="text-cyan-300 text-base sm:text-lg">100 / 100점</span>
              </div>
              <div className="flex justify-between items-center bg-indigo-950/60 px-4 py-2 rounded-xl">
                <span>오답으로 극복한 횟수</span>
                <span className="text-pink-300 text-base sm:text-lg">{incorrectCount}회</span>
              </div>
              <div className="flex justify-between items-center bg-indigo-950/60 px-4 py-2 rounded-xl">
                <span>격파한 우주 괴수</span>
                <span className="text-yellow-200">4마리 보스 완전 소탕 👾🔥🌀👽</span>
              </div>
            </div>

            {/* 오답이 있다면 오답노트 요약 제공 */}
            {incorrectList.length > 0 && (
              <div className="mt-4 border-t border-indigo-500/10 pt-3">
                <h4 className="text-xs sm:text-sm text-left text-pink-300 font-jua mb-2">
                  💡 내가 배운 오답 극복 리스트 ({incorrectList.length}개)
                </h4>
                <div className="max-h-24 overflow-y-auto text-[11px] text-left text-indigo-200/90 space-y-1.5 pr-1">
                  {incorrectList.map((q, i) => (
                    <div key={i} className="bg-indigo-950/40 p-1.5 rounded-lg border border-pink-500/10">
                      <b>• Q.{q.id} {q.category}:</b> {q.answer}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleRestart}
            id="restart_btn_end"
            className="mt-8 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-jua text-lg px-10 py-3.5 rounded-full shadow-lg hover:shadow-emerald-400/40 transform hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <i className="fa-solid fa-rotate-left mr-2"></i> 처음부터 다시 탐험하기!
          </button>
        </main>
      )}

      {/* ==========================================
          FOOTER - 저작권 및 유익한 문구
          ========================================== */}
      <footer className="w-full text-center py-4 z-10 text-[11px] sm:text-xs text-indigo-400/80 mt-6 border-t border-indigo-500/10">
        <p>© 2026 태양계 탐험 RPG 퀴즈. 초등 과학 5학년 1학기 태양계와 별 교육용 웹앱</p>
        <p className="mt-1">Font Awesome 아이콘과 Web Audio API를 활용해 귀엽고 생생하게 설계되었습니다.</p>
      </footer>

      {/* ==========================================
          [POPUP 1]: 오답 모달 팝업 (오답노트 학습용)
          ========================================== */}
      {showWrongModal && wrongModalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadein" id="wrong_modal">
          <div className="bg-indigo-900 border-2 border-pink-400/60 p-6 rounded-3xl max-w-md w-full shadow-2xl relative animate-popin text-center text-white">
            
            {/* 귀여운 장식용 캐릭터 */}
            <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-3 text-3xl">
              <i className="fa-solid fa-triangle-exclamation animate-bounce"></i>
            </div>

            <h3 className="text-2xl font-jua text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-pink-400">
              앗! 조금 아쉬워요!
            </h3>
            <p className="text-xs sm:text-sm text-indigo-200 mt-1">하지만 괜찮아요. 과학 지식을 쏙쏙 배워봐요!</p>

            {/* 오답 질문 내용 */}
            <div className="bg-indigo-950/80 p-3.5 rounded-2xl border border-indigo-700/50 my-4 text-left">
              <span className="text-[10px] uppercase font-jua bg-pink-500/20 border border-pink-400/30 text-pink-300 px-2 py-0.5 rounded">
                {wrongModalContent.category} 학습 질문
              </span>
              <p className="text-sm font-jua mt-1.5 leading-snug">
                {wrongModalContent.question}
              </p>
            </div>

            {/* 💡 우주 박사님의 지식 돋보기 (상세 친절한 설명) */}
            <div className="bg-yellow-400/5 border border-yellow-400/30 p-4 rounded-2xl text-left text-xs sm:text-sm leading-relaxed mb-5">
              <h4 className="font-jua text-yellow-300 flex items-center gap-1.5 mb-1 text-sm">
                <i className="fa-solid fa-lightbulb"></i> 우주 박사님의 지식 돋보기
              </h4>
              <p className="text-indigo-100 font-gaegu font-medium leading-relaxed">
                {wrongModalContent.explanation}
              </p>
            </div>

            <button
              onClick={handleRetryQuestion}
              id="retry_modal_btn"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-jua text-base py-3 rounded-2xl shadow-md cursor-pointer transform hover:scale-102 transition-all duration-300"
            >
              🚀 개념 이해 완료! 다시 도전하기!
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          [POPUP 2]: 레벨업 / 진화 축하 모달 팝업
          ========================================== */}
      {showEvolutionModal && evolutionModalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm" id="evolution_modal">
          <div className="bg-indigo-900 border-2 border-yellow-400/60 p-6 rounded-3xl max-w-md w-full shadow-2xl relative animate-popin text-center text-white">
            
            {/* 반짝이 폭죽 데코 */}
            <div className="absolute -top-6 -left-6 text-yellow-300 text-4xl animate-float"><i className="fa-solid fa-sparkles"></i></div>
            <div className="absolute -bottom-6 -right-6 text-pink-400 text-4xl animate-float-reverse"><i className="fa-solid fa-star-of-david"></i></div>

            <div className="w-20 h-20 bg-gradient-to-tr from-yellow-300 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-levelup">
              <i className="fa-solid fa-circle-arrow-up text-white text-4xl"></i>
            </div>

            <span className="bg-yellow-400/20 border border-yellow-300/40 text-yellow-300 px-4 py-1.5 rounded-full text-xs font-jua uppercase tracking-widest animate-pulse">
              🎉 경축! 엄청난 성장의 기운! 🎉
            </span>

            <h3 className="text-2xl sm:text-3xl font-jua mt-3 text-white">
              탐험가 <span className="text-yellow-300 font-bold">대진화!</span>
            </h3>
            
            <p className="text-xs sm:text-sm text-indigo-200 mt-1">
              정답을 연달아 맞추어 다음 궤도의 힘을 손에 넣었습니다!
            </p>

            {/* 새로운 진화 형태 프로필 카드 */}
            <div className="bg-indigo-950/90 border border-indigo-700/50 p-4 rounded-2xl my-4 text-center">
              <div className="w-16 h-16 bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-2 text-3xl shadow-inner border border-indigo-500/30">
                <i className={`fa-solid ${evolutionModalContent.iconClass}`}></i>
              </div>
              <h4 className="font-jua text-lg text-yellow-300">
                {evolutionModalContent.title}
              </h4>
              <p className="text-xs text-indigo-200 mt-1.5 font-gaegu max-w-xs mx-auto leading-relaxed">
                "{evolutionModalContent.description}"
              </p>
            </div>

            <button
              onClick={() => { playSfx('click'); setShowEvolutionModal(false); }}
              id="close_evolution_btn"
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-slate-950 font-jua text-base py-3 rounded-2xl shadow-md cursor-pointer transform hover:scale-102 transition-all duration-300"
            >
              👍 와! 신난다! 이 기세로 계속 전진!
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
