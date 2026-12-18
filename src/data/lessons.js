// 초급 회화 문법 데이터
// 규칙: 영어 예문은 최대 2문장, 바로 아래에 한국어 해석을 둔다.

export const lessons = [
  {
    id: 'be-verb',
    title: 'be동사 (am / is / are)',
    summary: '"~이다, ~에 있다"를 말할 때 써요.',
    explanation:
      '주어에 따라 모양이 바뀌어요. I는 am, he/she/it은 is, you/we/they는 are를 써요. 회화에서는 I\'m, you\'re, he\'s처럼 줄여서 자주 말해요.',
    pattern: 'I am / You are / He·She·It is / We·They are',
    examples: [
      { en: "Hi, I'm Jisu. Nice to meet you!", ko: '안녕, 나는 지수야. 만나서 반가워!' },
      { en: 'Are you okay? You look tired.', ko: '괜찮아? 너 피곤해 보여.' },
      { en: "Where's Tom? He's in the kitchen.", ko: '톰 어디 있어? 부엌에 있어.' },
      { en: "We're so late! The movie is about to start.", ko: '우리 너무 늦었어! 영화 곧 시작해.' },
    ],
    quiz: [
      {
        q: 'My sister ___ a nurse.',
        ko: '우리 언니는 간호사야.',
        options: ['am', 'is', 'are'],
        answer: 'is',
        tip: 'My sister는 3인칭 단수(she)라서 is를 써요.',
      },
      {
        q: '___ you hungry? Let\'s grab a bite.',
        ko: '배고파? 뭐 좀 먹자.',
        options: ['Am', 'Is', 'Are'],
        answer: 'Are',
        tip: 'you는 항상 are와 함께 써요.',
      },
      {
        q: "I ___ from Busan. What about you?",
        ko: '나는 부산 출신이야. 너는?',
        options: ['am', 'is', 'are'],
        answer: 'am',
        tip: 'I는 am과 짝이에요.',
      },
    ],
  },
  {
    id: 'present-simple',
    title: '일반동사 현재형',
    summary: '습관이나 늘 하는 일을 말할 때 써요.',
    explanation:
      '주어가 he/she/it(3인칭 단수)이면 동사 끝에 -s나 -es를 붙여요. 예: like → likes, watch → watches, have → has.',
    pattern: 'I/You/We/They + 동사원형 · He/She/It + 동사-s',
    examples: [
      { en: 'I drink coffee every morning.', ko: '나는 매일 아침 커피를 마셔.' },
      { en: 'My dad cooks on weekends. His pasta is amazing!', ko: '우리 아빠는 주말마다 요리해. 아빠 파스타 진짜 맛있어!' },
      { en: 'She works at a bank downtown.', ko: '그녀는 시내에 있는 은행에서 일해.' },
      { en: 'We usually meet at the cafe after class.', ko: '우리는 보통 수업 끝나고 카페에서 만나.' },
    ],
    quiz: [
      {
        q: 'He ___ soccer every Sunday.',
        ko: '그는 일요일마다 축구를 해.',
        options: ['play', 'plays', 'playing'],
        answer: 'plays',
        tip: 'He는 3인칭 단수 → plays.',
      },
      {
        q: 'My friends ___ K-pop a lot.',
        ko: '내 친구들은 케이팝을 많이 들어.',
        options: ['listen to', 'listens to', 'listening to'],
        answer: 'listen to',
        tip: 'My friends는 복수(they)라서 동사원형을 써요.',
      },
      {
        q: 'She ___ two cats. They are so cute!',
        ko: '그녀는 고양이 두 마리를 키워. 정말 귀여워!',
        options: ['have', 'has', 'haves'],
        answer: 'has',
        tip: 'have의 3인칭 단수형은 has예요.',
      },
    ],
  },
  {
    id: 'negative',
    title: '부정문 (don\'t / doesn\'t)',
    summary: '"~하지 않아"라고 말할 때 써요.',
    explanation:
      '일반동사 앞에 don\'t를 붙여요. 주어가 he/she/it이면 doesn\'t를 쓰고, 뒤의 동사는 원형으로 돌아가요. be동사는 뒤에 not만 붙이면 돼요 (I\'m not, isn\'t, aren\'t).',
    pattern: "주어 + don't/doesn't + 동사원형 · 주어 + be + not",
    examples: [
      { en: "Sorry, I don't eat meat.", ko: '미안, 나 고기 안 먹어.' },
      { en: "He doesn't like horror movies. Let's pick a comedy.", ko: '걔는 공포영화 안 좋아해. 코미디로 고르자.' },
      { en: "It's not my fault!", ko: '그거 내 잘못 아니야!' },
      { en: "We don't have time. Let's take a taxi.", ko: '우리 시간 없어. 택시 타자.' },
    ],
    quiz: [
      {
        q: "She ___ drink coffee at night.",
        ko: '그녀는 밤에 커피를 안 마셔.',
        options: ["don't", "doesn't", "isn't"],
        answer: "doesn't",
        tip: "She + doesn't + 동사원형.",
      },
      {
        q: "I ___ know his phone number.",
        ko: '나 걔 전화번호 몰라.',
        options: ["don't", "doesn't", "am not"],
        answer: "don't",
        tip: "know는 일반동사라 I don't know.",
      },
      {
        q: "They ___ here yet. Let's wait a bit.",
        ko: '걔네 아직 안 왔어. 조금 기다리자.',
        options: ["don't", "aren't", "isn't"],
        answer: "aren't",
        tip: '"여기 있다"는 be동사 → They aren\'t here.',
      },
    ],
  },
  {
    id: 'questions',
    title: '의문문 (Do / Does)',
    summary: '"~해?"라고 물어볼 때 써요.',
    explanation:
      '문장 맨 앞에 Do를 붙여요. 주어가 he/she/it이면 Does를 쓰고 동사는 원형이에요. be동사 문장은 be동사를 주어 앞으로 보내면 돼요.',
    pattern: 'Do/Does + 주어 + 동사원형? · Be + 주어 ~?',
    examples: [
      { en: 'Do you like spicy food?', ko: '너 매운 음식 좋아해?' },
      { en: 'Does he live near here?', ko: '걔 이 근처에 살아?' },
      { en: 'Do you have a minute? I need your help.', ko: '잠깐 시간 있어? 네 도움이 필요해.' },
      { en: 'Is this seat taken?', ko: '이 자리 주인 있어요?' },
    ],
    quiz: [
      {
        q: '___ your brother play the guitar?',
        ko: '너희 형 기타 쳐?',
        options: ['Do', 'Does', 'Is'],
        answer: 'Does',
        tip: 'your brother = he → Does.',
      },
      {
        q: '___ you want some water?',
        ko: '물 좀 줄까?',
        options: ['Do', 'Does', 'Are'],
        answer: 'Do',
        tip: 'want는 일반동사, 주어 you → Do.',
      },
      {
        q: '___ she your roommate?',
        ko: '그 애가 네 룸메이트야?',
        options: ['Do', 'Does', 'Is'],
        answer: 'Is',
        tip: '"~이다"는 be동사 의문문 → Is she ~?',
      },
    ],
  },
  {
    id: 'present-progressive',
    title: '현재진행형 (be + -ing)',
    summary: '"지금 ~하고 있어"라고 말할 때 써요.',
    explanation:
      'be동사(am/is/are) 뒤에 동사-ing를 붙여요. 지금 이 순간 하고 있는 일이나, 요즘 하고 있는 일을 말할 때 써요.',
    pattern: '주어 + am/is/are + 동사-ing',
    examples: [
      { en: "I'm watching TV. Can I call you back?", ko: '나 TV 보는 중이야. 내가 다시 전화해도 돼?' },
      { en: "What are you doing? It smells great!", ko: '뭐 하고 있어? 냄새 좋다!' },
      { en: "She's talking on the phone right now.", ko: '그녀는 지금 통화 중이야.' },
      { en: "It's raining. Don't forget your umbrella.", ko: '비 오고 있어. 우산 잊지 마.' },
    ],
    quiz: [
      {
        q: "Shh! The baby is ___.",
        ko: '쉿! 아기 자고 있어.',
        options: ['sleep', 'sleeps', 'sleeping'],
        answer: 'sleeping',
        tip: 'be동사(is) 뒤에 -ing.',
      },
      {
        q: "We ___ waiting for the bus.",
        ko: '우리 버스 기다리는 중이야.',
        options: ['am', 'is', 'are'],
        answer: 'are',
        tip: 'We + are + -ing.',
      },
      {
        q: "What ___ you cooking?",
        ko: '뭐 요리하고 있어?',
        options: ['do', 'are', 'is'],
        answer: 'are',
        tip: '진행형 의문문은 be동사를 앞으로 → What are you cooking?',
      },
    ],
  },
  {
    id: 'past-simple',
    title: '과거형',
    summary: '"~했어"라고 지난 일을 말할 때 써요.',
    explanation:
      '보통 동사 끝에 -ed를 붙여요 (watch → watched). go → went, eat → ate처럼 불규칙 동사도 있어요. be동사의 과거는 was/were이고, 부정·의문은 did를 써요.',
    pattern: '주어 + 동사-ed · did not + 동사원형 · Did + 주어 + 동사원형?',
    examples: [
      { en: 'I went to the beach last weekend. It was so fun!', ko: '나 지난 주말에 바다 갔어. 진짜 재밌었어!' },
      { en: 'Did you eat lunch?', ko: '점심 먹었어?' },
      { en: "I didn't sleep well last night.", ko: '어젯밤에 잠을 잘 못 잤어.' },
      { en: 'We watched a movie together yesterday.', ko: '우리 어제 같이 영화 봤어.' },
    ],
    quiz: [
      {
        q: 'I ___ my phone at home this morning.',
        ko: '나 오늘 아침에 폰을 집에 두고 왔어.',
        options: ['leave', 'left', 'leaved'],
        answer: 'left',
        tip: 'leave의 과거형은 불규칙 left.',
      },
      {
        q: '___ you see the game last night?',
        ko: '어젯밤 경기 봤어?',
        options: ['Do', 'Did', 'Were'],
        answer: 'Did',
        tip: '과거 의문문은 Did + 주어 + 동사원형.',
      },
      {
        q: 'The party ___ great. Thanks for inviting me!',
        ko: '파티 정말 좋았어. 초대해줘서 고마워!',
        options: ['is', 'was', 'were'],
        answer: 'was',
        tip: 'The party는 단수 → was.',
      },
    ],
  },
  {
    id: 'future',
    title: '미래 (will / be going to)',
    summary: '"~할 거야"라고 앞으로의 일을 말할 때 써요.',
    explanation:
      'will은 말하는 순간 정한 일이나 약속에, be going to는 이미 계획해 둔 일에 자주 써요. 둘 다 뒤에는 동사원형이 와요.',
    pattern: '주어 + will + 동사원형 · 주어 + be going to + 동사원형',
    examples: [
      { en: "I'll get the door.", ko: '내가 문 열게.' },
      { en: "I'm going to visit my grandma this weekend.", ko: '나 이번 주말에 할머니 댁에 갈 거야.' },
      { en: "Don't worry. I'll text you later.", ko: '걱정 마. 이따 문자할게.' },
      { en: 'Are you going to come to the party?', ko: '너 파티에 올 거야?' },
    ],
    quiz: [
      {
        q: "It's cold. I ___ close the window.",
        ko: '춥다. 내가 창문 닫을게.',
        options: ['will', 'am', 'going'],
        answer: 'will',
        tip: '그 자리에서 정한 일 → will.',
      },
      {
        q: "We're going to ___ a new car next month.",
        ko: '우리 다음 달에 새 차 살 거야.',
        options: ['buy', 'buying', 'bought'],
        answer: 'buy',
        tip: 'be going to 뒤에는 동사원형.',
      },
      {
        q: "She ___ going to study abroad.",
        ko: '그녀는 유학 갈 거야.',
        options: ['will', 'is', 'does'],
        answer: 'is',
        tip: 'She + is + going to.',
      },
    ],
  },
  {
    id: 'can',
    title: '조동사 can',
    summary: '"~할 수 있어", "~해도 돼?"라고 말할 때 써요.',
    explanation:
      'can 뒤에는 항상 동사원형이 와요. 능력(할 수 있다), 허락(해도 된다), 부탁(해 줄래?)에 두루 써요. 부정은 can\'t예요.',
    pattern: '주어 + can + 동사원형 · Can + 주어 + 동사원형?',
    examples: [
      { en: 'Can you help me with this?', ko: '이것 좀 도와줄 수 있어?' },
      { en: "I can't hear you. The music is too loud.", ko: '네 말이 안 들려. 음악이 너무 시끄러워.' },
      { en: 'Can I try this on?', ko: '이거 입어봐도 돼요?' },
      { en: 'She can speak three languages.', ko: '그녀는 3개 국어를 할 수 있어.' },
    ],
    quiz: [
      {
        q: 'He can ___ really fast.',
        ko: '그는 정말 빨리 달릴 수 있어.',
        options: ['run', 'runs', 'running'],
        answer: 'run',
        tip: 'can 뒤에는 주어와 상관없이 동사원형.',
      },
      {
        q: '___ I use your charger?',
        ko: '네 충전기 써도 돼?',
        options: ['Do', 'Can', 'Am'],
        answer: 'Can',
        tip: '허락을 구할 때 Can I ~?',
      },
      {
        q: "Sorry, I ___ come tomorrow. I have work.",
        ko: '미안, 나 내일 못 가. 일이 있어.',
        options: ["can't", "don't can", "not can"],
        answer: "can't",
        tip: 'can의 부정은 can\'t (cannot).',
      },
    ],
  },
  {
    id: 'there-is',
    title: 'There is / There are',
    summary: '"~이 있어"라고 존재를 말할 때 써요.',
    explanation:
      '뒤에 오는 명사가 하나면 There is, 여러 개면 There are를 써요. 회화에서는 There\'s로 줄여서 많이 말해요.',
    pattern: 'There is + 단수 명사 · There are + 복수 명사',
    examples: [
      { en: "There's a nice cafe around the corner.", ko: '모퉁이 돌면 괜찮은 카페가 있어.' },
      { en: 'There are too many people here. Let\'s go somewhere else.', ko: '여기 사람이 너무 많아. 다른 데 가자.' },
      { en: 'Is there a bathroom near here?', ko: '이 근처에 화장실 있어요?' },
      { en: "There isn't any milk left.", ko: '우유가 하나도 안 남았어.' },
    ],
    quiz: [
      {
        q: 'There ___ a problem with my order.',
        ko: '제 주문에 문제가 있어요.',
        options: ['is', 'are', 'am'],
        answer: 'is',
        tip: 'a problem은 단수 → There is.',
      },
      {
        q: 'There ___ two pharmacies on this street.',
        ko: '이 거리에 약국이 두 개 있어.',
        options: ['is', 'are', 'be'],
        answer: 'are',
        tip: 'two pharmacies는 복수 → There are.',
      },
      {
        q: '___ there any good restaurants nearby?',
        ko: '근처에 괜찮은 식당 있어?',
        options: ['Is', 'Are', 'Do'],
        answer: 'Are',
        tip: 'restaurants가 복수 → Are there ~?',
      },
    ],
  },
  {
    id: 'imperative',
    title: '명령문 & Let\'s',
    summary: '"~해", "~하자"라고 말할 때 써요.',
    explanation:
      '주어 없이 동사원형으로 시작하면 "~해"라는 말이 돼요. please를 붙이면 더 공손해지고, Don\'t로 시작하면 "~하지 마"예요. Let\'s + 동사원형은 "~하자"예요.',
    pattern: '동사원형 ~ · Don\'t + 동사원형 · Let\'s + 동사원형',
    examples: [
      { en: 'Please have a seat.', ko: '앉으세요.' },
      { en: "Don't worry about it.", ko: '그건 걱정하지 마.' },
      { en: "Let's grab some lunch. I'm starving!", ko: '점심 먹으러 가자. 배고파 죽겠어!' },
      { en: 'Be careful! The floor is wet.', ko: '조심해! 바닥이 젖었어.' },
    ],
    quiz: [
      {
        q: '___ quiet, please. The baby is sleeping.',
        ko: '조용히 해 주세요. 아기가 자고 있어요.',
        options: ['Be', 'Is', 'Are'],
        answer: 'Be',
        tip: 'be동사 명령문은 원형 Be로 시작해요.',
      },
      {
        q: "Let's ___ a break.",
        ko: '잠깐 쉬자.',
        options: ['take', 'takes', 'taking'],
        answer: 'take',
        tip: "Let's 뒤에는 동사원형.",
      },
      {
        q: "___ touch that! It's hot.",
        ko: '그거 만지지 마! 뜨거워.',
        options: ["Don't", "Doesn't", "Not"],
        answer: "Don't",
        tip: '"~하지 마"는 Don\'t + 동사원형.',
      },
    ],
  },
];
