window.OS_UNITS = [
  {
    id: "os-structure",
    order: 1,
    title: "作業系統結構",
    shortTitle: "OS 結構",
    summary: "第一章：整理作業系統結構的各個單元概念。",
    topics: []
  },
  {
    id: "process-synchronization",
    order: 10,
    title: "行程同步",
    shortTitle: "同步",
    summary: "整理 race condition、critical section、互斥、semaphore、monitor 等同步主題。",
    topics: [
      {
        id: "race-condition",
        order: 10,
        status: "已加入",
        title: "Race Condition",
        shortTitle: "Race Condition",
        category: "同步問題基礎",
        summary:
          "當多個 process 或 thread 同時讀寫 shared data，最後結果取決於執行交錯順序，就會形成 race condition。",
        estimatedMinutes: 14,
        tags: ["Shared Data", "Interleaving", "Lost Update"],
        objectives: [
          "理解 race condition 為什麼會發生",
          "看懂 read-modify-write 被交錯執行時如何造成 lost update",
          "能分辨 deterministic result 與 nondeterministic result",
          "知道為什麼 race condition 是後續同步工具要解決的根本問題"
        ],
        sections: [
          {
            heading: "定義",
            body:
              "Race condition 是指多個執行單位同時操作同一份 shared data，而程式結果取決於誰先執行、誰後執行。當排程交錯不同，結果也可能不同，這會讓程式很難測試和除錯。"
          },
          {
            heading: "典型例子",
            body:
              "假設 counter 初始值是 5，P0 和 P1 都執行 counter++。counter++ 不是單一步驟，而是 read、add、write。如果兩邊都先讀到 5，最後可能都寫回 6，結果少加了一次。"
          },
          {
            heading: "為什麼 OS 會關心",
            body:
              "作業系統中很多資料結構都會被多個 process、thread 或 interrupt handler 共享，例如 ready queue、檔案表、記憶體配置資料。沒有同步保護時，資料很容易被更新到不一致的狀態。"
          },
          {
            heading: "解決方向",
            body:
              "要處理 race condition，通常要找出 critical section，然後用 mutual exclusion 確保一次只有一個執行單位能操作 shared data。Peterson、Bakery、mutex、semaphore 都是在這條線上發展出的工具。"
          }
        ],
        pseudocode: `// shared variable
int counter = 5;

// P0 and P1 both execute counter++
temp = counter;   // read
temp = temp + 1;  // modify
counter = temp;   // write

// Possible interleaving:
// P0 reads counter = 5
// P1 reads counter = 5
// P0 writes counter = 6
// P1 writes counter = 6
// Expected result: 7
// Actual result: 6`,
        visual: {
          src: "assets/race-condition-visual.svg",
          alt: "兩個 process 同時讀取並寫回 counter，造成 lost update 的 race condition 圖解",
          caption: "P0 和 P1 都讀到舊值 5，各自加 1 後寫回 6；後寫的蓋掉先寫的，其中一次更新就遺失了。"
        },
        review: [
          "Race condition 的關鍵是：多個執行單位同時操作 shared data，而且結果取決於執行交錯順序。",
          "counter++ 看似一行，實際上是 read、modify、write 三步，中間可能被其他執行單位插入。",
          "解法是找出 critical section，再用 mutual exclusion 保護它。"
        ],
        quiz: [
          {
            question: "Race condition 的結果為什麼難以預測？",
            answer: "因為結果取決於 process 或 thread 的執行交錯順序，而排程順序可能每次都不同。"
          },
          {
            question: "counter++ 為什麼可能不是安全的？",
            answer: "因為它通常包含 read、add、write 多個步驟，兩個執行單位交錯時可能讀到同一個舊值並覆蓋彼此的更新。"
          },
          {
            question: "Race condition 通常要靠什麼概念解決？",
            answer: "先找出 critical section，再用 mutual exclusion 或同步工具保護 shared data。"
          }
        ]
      },
      {
        id: "critical-section",
        order: 20,
        status: "已加入",
        title: "Critical Section",
        shortTitle: "Critical Section",
        category: "同步問題基礎",
        summary:
          "Critical section 是會存取 shared data 的程式區段，必須被同步機制保護，避免多個 process 同時進入。",
        estimatedMinutes: 16,
        tags: ["Mutual Exclusion", "Progress", "Bounded Waiting"],
        objectives: [
          "理解 critical section 在程式流程中的位置",
          "能說明 entry section、critical section、exit section、remainder section",
          "掌握 critical section problem 的三個條件",
          "知道後續演算法會如何圍繞這三個條件設計"
        ],
        sections: [
          {
            heading: "四個區段",
            body:
              "一個 process 通常會先在 entry section 嘗試取得進入權，進入 critical section 操作 shared data，完成後在 exit section 釋放權限，最後回到 remainder section 執行其他不共享資料的工作。"
          },
          {
            heading: "Mutual Exclusion",
            body:
              "Mutual exclusion 要求同一時間最多只能有一個 process 在 critical section。這是避免 shared data 被同時改壞的基本要求。"
          },
          {
            heading: "Progress",
            body:
              "如果 critical section 沒有人使用，而且有 process 想進入，系統必須能在有限決策中選出下一個進入者，不能被不相關的 process 阻擋。"
          },
          {
            heading: "Bounded Waiting",
            body:
              "Bounded waiting 要求 process 提出進入要求後，其他 process 進入 critical section 的次數有上限，避免某個 process 永遠等不到，也就是 starvation。"
          }
        ],
        pseudocode: `do {
  // entry section
  // request permission to enter

  // critical section
  // access shared data or shared resource

  // exit section
  // release permission

  // remainder section
  // other work that does not touch shared data
} while (true);`,
        visual: {
          src: "assets/critical-section-visual.svg",
          alt: "Process 從 entry section 進入 critical section 再離開到 remainder section 的流程圖",
          caption: "Process 依序經過 entry、critical、exit、remainder 四個區段；下方三項是好的解法必須同時滿足的條件。"
        },
        review: [
          "Entry section 取得進入權，exit section 釋放進入權，中間的 critical section 才會存取 shared data。",
          "Mutual exclusion 管「同時最多一個」，progress 管「空著時要能選出下一位」，bounded waiting 管「不能無限期被插隊」。",
          "評估任何同步演算法時，都可以逐一檢查這三個條件。"
        ],
        quiz: [
          {
            question: "Critical section 通常在保護什麼？",
            answer: "它保護會讀寫 shared data 或 shared resource 的程式區段。"
          },
          {
            question: "Entry section 的角色是什麼？",
            answer: "Entry section 用來檢查或等待進入權，確保進入 critical section 前滿足同步規則。"
          },
          {
            question: "Bounded waiting 想避免什麼問題？",
            answer: "它想避免某個 process 一直被其他 process 插隊，永遠無法進入 critical section，也就是 starvation。"
          }
        ]
      },
      {
        id: "peterson-algorithm",
        order: 30,
        status: "已加入",
        title: "形成同步的 Peterson 演算法",
        shortTitle: "Peterson 演算法",
        category: "互斥與臨界區間",
        summary:
          "用兩個 shared variables 讓兩個 process 在沒有硬體原子指令的前提下達成 mutual exclusion。",
        estimatedMinutes: 18,
        tags: ["Mutual Exclusion", "Busy Waiting", "Critical Section"],
        objectives: [
          "理解 critical section problem 的三個要求",
          "看懂 flag 與 turn 如何一起決定誰可以進入 critical section",
          "能說明 Peterson 演算法為什麼只適用於兩個 process",
          "知道它的教學價值與現代系統中的限制"
        ],
        sections: [
          {
            heading: "核心問題",
            body:
              "當兩個 process 會同時讀寫同一份 shared data 時，如果它們一起進入 critical section，就可能造成 race condition。同步演算法的目標，是讓同一時間最多只有一個 process 進入 critical section。"
          },
          {
            heading: "演算法直覺",
            body:
              "每個 process 先用 flag 表示「我想進去」，再把 turn 讓給對方。若對方也想進去，而且 turn 正好是對方，就先等待。這個設計讓兩邊同時競爭時一定有一方禮讓，避免兩個 process 同時進入。"
          },
          {
            heading: "三個同步要求",
            body:
              "Mutual exclusion：同一時間最多一個 process 在 critical section。Progress：如果 critical section 空著，想進入的 process 不會被無關 process 阻擋。Bounded waiting：一個 process 表明想進入後，不會永遠等不到。"
          },
          {
            heading: "限制與現代觀點",
            body:
              "Peterson 演算法假設讀寫 shared variables 的行為符合較簡單的記憶體模型。在現代 CPU、編譯器最佳化、多核心快取下，實務上通常使用 mutex、semaphore、monitor 或硬體支援的 atomic instruction。"
          }
        ],
        pseudocode: `do {
  flag[i] = true;
  turn = j;

  while (flag[j] && turn == j) {
    // busy wait
  }

  // critical section

  flag[i] = false;

  // remainder section
} while (true);`,
        visual: {
          src: "assets/peterson-visual.svg",
          alt: "Peterson 演算法中兩個 process 透過 flag 與 turn 協調 critical section",
          caption: "兩個 process 都用 flag 表示想進入，再由 turn 決定誰先；被要求禮讓的一方 busy wait，另一方進入 critical section。"
        },
        simulation: {
          metrics: ["flag[0]", "flag[1]", "turn"],
          processes: ["P0", "P1"],
          states: [
            { values: ["false", "false", "-"], lanes: ["remainder section", "remainder section"] },
            { values: ["true", "false", "1"], lanes: ["想進入，禮讓 P1", "remainder section"] },
            { values: ["true", "true", "0"], lanes: ["等待條件檢查", "想進入，禮讓 P0"] },
            { values: ["true", "true", "0"], lanes: ["critical section", "busy waiting"] },
            { values: ["false", "true", "0"], lanes: ["離開 critical section", "critical section"] }
          ]
        },
        review: [
          "flag[i] 表示「我想進去」，turn = j 表示「你先請」，兩者要搭配使用才能正確同步。",
          "只有在對方也想進入，而且 turn 指向對方時，自己才需要等待。",
          "標準版只適用於兩個 process，而且在現代 CPU 的記憶體模型下不能直接照搬使用。"
        ],
        quiz: [
          {
            question: "Peterson 演算法中，flag[i] = true 代表什麼？",
            answer: "代表 process i 想進入 critical section。"
          },
          {
            question: "為什麼要設定 turn = j？",
            answer: "當兩個 process 同時想進入時，process i 先把優先權讓給 j，讓競爭能被打破。"
          },
          {
            question: "這個演算法適用幾個 process？",
            answer: "標準 Peterson 演算法適用於兩個 process。"
          }
        ]
      },
      {
        id: "bakery-algorithm",
        order: 40,
        status: "已加入",
        title: "Bakery Algorithm",
        shortTitle: "Bakery Algorithm",
        category: "互斥與臨界區間",
        summary:
          "用「抽號碼牌」的概念讓多個 process 依照號碼與 process id 的字典序進入 critical section。",
        estimatedMinutes: 22,
        tags: ["Mutual Exclusion", "Bounded Waiting", "N Processes"],
        objectives: [
          "理解 choosing 與 number 陣列分別負責什麼",
          "看懂 ticket number 與 process id 如何決定進入順序",
          "能說明 Bakery Algorithm 如何支援多個 process",
          "知道它和 Peterson 演算法都偏向理論教學，實務上通常使用 OS 或硬體提供的同步工具"
        ],
        sections: [
          {
            heading: "核心想法",
            body:
              "Bakery Algorithm 的直覺就像麵包店抽號碼牌。每個想進入 critical section 的 process 先拿一個比目前最大號碼還大的 number，接著等待所有號碼比自己小，或號碼相同但 process id 比自己小的 process 先進入。"
          },
          {
            heading: "choosing 的用途",
            body:
              "choosing[i] 用來表示 process i 正在挑號碼。其他 process 會先等它挑完，避免看到一個尚未完成更新的 number[i]，讓比較順序變得不一致。"
          },
          {
            heading: "排序規則",
            body:
              "若 number[j] 不等於 0，而且 pair(number[j], j) 小於 pair(number[i], i)，process i 就要等待。這裡的 pair 比較先看號碼，號碼相同時再看 process id。"
          },
          {
            heading: "同步性質",
            body:
              "Bakery Algorithm 可以滿足 mutual exclusion、progress 與 bounded waiting。因為每個等待中的 process 都有可比較的號碼，而且離開 critical section 時會把自己的 number 設回 0。"
          }
        ],
        pseudocode: `do {
  choosing[i] = true;
  number[i] = max(number[0], number[1], ..., number[n - 1]) + 1;
  choosing[i] = false;

  for (j = 0; j < n; j++) {
    while (choosing[j]) {
      // wait until process j receives its number
    }

    while (number[j] != 0 &&
           (number[j], j) < (number[i], i)) {
      // busy wait
    }
  }

  // critical section

  number[i] = 0;

  // remainder section
} while (true);`,
        visual: {
          src: "assets/bakery-visual.svg",
          alt: "Bakery Algorithm 中多個 process 抽號碼牌並依序進入 critical section",
          caption: "每個 process 先抽號碼牌，再比較 (number, process id)；最小的先進入 critical section，其他人依序等待。"
        },
        simulation: {
          metrics: ["number[0]", "number[1]", "number[2]", "目前最小 ticket"],
          processes: ["P0", "P1", "P2"],
          states: [
            { values: ["0", "0", "0", "-"], lanes: ["remainder section", "remainder section", "remainder section"] },
            { values: ["1", "0", "0", "(1, P0)"], lanes: ["抽到 1 號", "remainder section", "remainder section"] },
            { values: ["1", "2", "3", "(1, P0)"], lanes: ["等待比較", "抽到 2 號", "抽到 3 號"] },
            { values: ["1", "2", "3", "(1, P0)"], lanes: ["critical section", "busy waiting", "busy waiting"] },
            { values: ["0", "2", "3", "(2, P1)"], lanes: ["離開，number[0] = 0", "critical section", "busy waiting"] },
            { values: ["0", "0", "3", "(3, P2)"], lanes: ["remainder section", "離開，number[1] = 0", "critical section"] }
          ]
        },
        review: [
          "number[i] 是號碼牌，0 代表目前不想進入；choosing[i] 代表正在抽號碼。",
          "兩個 process 可能抽到相同號碼，這時由 process id 較小的先進入。",
          "它把互斥推廣到 n 個 process，並滿足 mutual exclusion、progress 與 bounded waiting。"
        ],
        quiz: [
          {
            question: "Bakery Algorithm 的 number[i] = 0 代表什麼？",
            answer: "代表 process i 目前不想進入 critical section，或已經離開 critical section。"
          },
          {
            question: "為什麼比較時要看 (number[i], i) 這個 pair？",
            answer: "number 決定主要順序；如果兩個 process 拿到相同號碼，就用 process id 打破平手。"
          },
          {
            question: "choosing[i] 的主要作用是什麼？",
            answer: "表示 process i 正在挑號碼，讓其他 process 等它挑完後再比較，避免讀到中間狀態。"
          }
        ]
      },
      {
        id: "test-and-set-basic",
        order: 50,
        status: "已加入",
        title: "TestAndSet 硬體鎖：不滿足 Bounded Waiting",
        shortTitle: "TestAndSet 基本版",
        category: "硬體同步指令",
        summary:
          "用硬體提供的 TestAndSet 原子指令做 spin lock，可以保證 mutual exclusion，但等待中的 process 可能一直搶不到鎖。",
        estimatedMinutes: 18,
        tags: ["Hardware Lock", "TestAndSet", "Spin Lock"],
        objectives: [
          "理解 TestAndSet 為什麼必須是 atomic instruction",
          "看懂 lock = true 表示門被鎖住，lock = false 表示可以嘗試進入",
          "能說明基本版可以滿足 mutual exclusion，但不保證 bounded waiting",
          "知道 busy waiting 會讓 process 在原地反覆檢查鎖"
        ],
        sections: [
          {
            heading: "TestAndSet 在做什麼",
            body:
              "TestAndSet(target) 會一次完成兩件事：先回傳 target 原本的值，再把 target 設成 true。因為這兩件事不可被切開，所以兩個 process 不可能同時看到 lock 原本是 false。"
          },
          {
            heading: "擬人化直覺",
            body:
              "把 lock 想成 critical section 門上的門把。每個 process 經過時都會一邊摸門把、一邊把門鎖上。摸到原本沒鎖的人可以進去；摸到已經鎖住的人只能在門口原地等。"
          },
          {
            heading: "為什麼不滿足 Bounded Waiting",
            body:
              "當某個 process 離開並把 lock 放開後，所有等待者一起搶門把。排程器可能一直讓同一批 process 先搶到，使某個等待很久的 process 反覆落空，因此沒有等待次數上限。"
          },
          {
            heading: "它仍然有價值",
            body:
              "雖然基本版不公平，但它展示了硬體原子指令如何直接支援 mutual exclusion。很多更高階同步工具，像 mutex 或 spinlock，都會建立在類似的硬體原子操作上。"
          }
        ],
        pseudocode: `// shared variable
boolean lock = false;

boolean TestAndSet(boolean *target) {
  boolean old = *target;  // 我先偷看門把原本有沒有被鎖
  *target = true;         // 不管怎樣，我立刻把門鎖上
  return old;             // 回報剛剛看到的狀態
}

do {
  while (TestAndSet(&lock)) {
    // 門已經被別人鎖住了，我只能在門口轉圈等
    // 誰下一次先摸到門把，完全看排程運氣
  }

  // critical section
  // 我摸到的是 unlocked，所以現在輪到我進房間用 shared data

  lock = false;
  // 我離開房間，把門把放開；但我沒有指定下一個誰可以進來

  // remainder section
} while (true);`,
        visual: {
          src: "assets/test-and-set-basic-visual.svg",
          alt: "TestAndSet 基本版中多個 process 同時搶同一把 lock，可能有人一直搶不到",
          caption: "P0 先摸到 lock 並進入 critical section，P1 和 P2 只能原地重試；atomic 保證互斥，但不保證公平。"
        },
        simulation: {
          metrics: ["lock", "目前持有者", "公平性"],
          processes: ["P0", "P1", "P2"],
          states: [
            { values: ["false", "-", "尚未競爭"], lanes: ["準備摸門把", "準備摸門把", "準備摸門把"] },
            { values: ["true", "P0", "P0 先搶到"], lanes: ["critical section", "busy waiting", "busy waiting"] },
            { values: ["false", "-", "所有人再搶"], lanes: ["離開並放開 lock", "立刻再試", "還在等待"] },
            { values: ["true", "P1", "P2 又落空"], lanes: ["remainder section", "critical section", "busy waiting"] },
            { values: ["true", "P0", "沒有等待上限"], lanes: ["再次搶到", "remainder section", "可能一直等"] }
          ]
        },
        review: [
          "TestAndSet 把「讀舊值」和「設成 true」合成一個不可分割的動作。",
          "回傳 false 代表搶到鎖，可以進入；回傳 true 代表鎖已被占用，要繼續 busy waiting。",
          "基本版滿足 mutual exclusion，但釋放後大家重新競爭，所以不滿足 bounded waiting。"
        ],
        quiz: [
          {
            question: "TestAndSet 為什麼能做 mutual exclusion？",
            answer: "因為讀取舊值與設定新值是 atomic 的，不會有兩個 process 同時看到 lock 原本是 false。"
          },
          {
            question: "基本版 TestAndSet 為什麼不滿足 bounded waiting？",
            answer: "釋放 lock 後沒有指定下一位，所有等待者一起競爭，某個 process 可能一直搶輸。"
          },
          {
            question: "busy waiting 在這裡代表什麼？",
            answer: "代表 process 沒有睡眠，而是不斷執行 TestAndSet 檢查 lock 是否被釋放。"
          }
        ]
      },
      {
        id: "test-and-set-bounded-waiting",
        order: 60,
        status: "已加入",
        title: "TestAndSet 硬體鎖：加入 waiting[n] 的 Bounded Waiting 版本",
        shortTitle: "TestAndSet 公平版",
        category: "硬體同步指令",
        summary:
          "用 waiting[n] 記錄誰在排隊，離開 critical section 時把進入權交給下一位等待者，讓等待有上限。",
        estimatedMinutes: 24,
        tags: ["Hardware Lock", "Bounded Waiting", "Waiting Array"],
        objectives: [
          "理解 waiting[i] 如何表示 process i 正在排隊",
          "看懂 key 如何搭配 TestAndSet 控制 entry section",
          "能說明離開時為什麼要找下一個 waiting[j]",
          "理解這個版本如何補上 bounded waiting"
        ],
        sections: [
          {
            heading: "核心差異",
            body:
              "基本版只靠一把 lock，放開後大家自由競爭。Bounded waiting 版本多了 waiting[n]，讓每個想進入的 process 先舉手登記，離開的人會沿著順序找下一位等待者。"
          },
          {
            heading: "擬人化直覺",
            body:
              "把 lock 想成房間門，把 waiting[i] 想成第 i 個同學舉手說「我在排隊」。離開房間的人不是直接開門讓大家亂衝，而是點名下一位舉手的人，把通行權交給他。"
          },
          {
            heading: "key 的角色",
            body:
              "key 像 process 手上的試門結果。只要 key 還是 true，就代表門仍被鎖住；如果自己被前一位點名，waiting[i] 會變 false，也可以結束等待並進入 critical section。"
          },
          {
            heading: "為什麼滿足 Bounded Waiting",
            body:
              "離開者會從 i + 1 開始循環尋找下一個 waiting[j]。因此等待者會照循環順序被交棒，不會無限次被新來或剛離開的人插隊。"
          }
        ],
        pseudocode: `// shared variables
boolean lock = false;
boolean waiting[n] = { false };

do {
  waiting[i] = true;
  // 我舉手：老師，我想進 critical section，請不要忘記我

  boolean key = true;
  // key 像我手上的門票狀態；true 代表我還不能進去

  while (waiting[i] && key) {
    key = TestAndSet(&lock);
    // 我還在排隊，而且門票還沒放行，所以持續試門把
    // 如果 lock 原本是 false，key 會變 false，我就搶到門
    // 如果前一位直接點名我，waiting[i] 會變 false，我也能進
  }

  waiting[i] = false;
  // 我已經進門了，把自己的舉手牌放下

  // critical section
  // 現在輪到我安全地使用 shared data

  j = (i + 1) % n;
  while ((j != i) && !waiting[j]) {
    j = (j + 1) % n;
    // 我離開前沿著座位找下一個舉手的人
  }

  if (j == i) {
    lock = false;
    // 沒有人在等，我把門解鎖，下一位可以自由試門
  } else {
    waiting[j] = false;
    // 我找到下一位了，不開放大家亂搶，直接把通行權交給 j
  }

  // remainder section
} while (true);`,
        visual: {
          src: "assets/test-and-set-waiting-visual.svg",
          alt: "TestAndSet bounded waiting 版本用 waiting 陣列記錄排隊者並交棒給下一位",
          caption: "P1 和 P2 用 waiting = true 舉手排隊；P0 離開時沿著循環順序找到下一位，直接把進入權交給對方。"
        },
        simulation: {
          metrics: ["lock", "waiting[0..2]", "下一位"],
          processes: ["P0", "P1", "P2"],
          states: [
            { values: ["false", "[false, false, false]", "-"], lanes: ["remainder section", "remainder section", "remainder section"] },
            { values: ["true", "[false, true, true]", "P0 使用中"], lanes: ["critical section", "舉手排隊", "舉手排隊"] },
            { values: ["true", "[false, true, true]", "找 P1"], lanes: ["準備離開並找下一位", "等待被點名", "等待被點名"] },
            { values: ["true", "[false, false, true]", "P1"], lanes: ["交棒給 P1", "critical section", "等待下一輪"] },
            { values: ["true", "[false, false, false]", "P2"], lanes: ["remainder section", "交棒給 P2", "critical section"] },
            { values: ["false", "[false, false, false]", "沒人等待"], lanes: ["remainder section", "remainder section", "離開並解鎖"] }
          ]
        },
        review: [
          "waiting[i] 記錄誰在排隊，key 記錄自己試鎖的結果；兩者任一變成 false，就能結束等待。",
          "有人等待時，離開者把 waiting[j] 設成 false 來交棒，lock 維持 true；沒人等待時才把 lock 設成 false。",
          "交棒依循環順序進行，所以每個等待者最多等其他 n - 1 個 process 各進入一次。"
        ],
        quiz: [
          {
            question: "waiting[i] = true 代表什麼？",
            answer: "代表 process i 已經表明想進入 critical section，正在排隊等待。"
          },
          {
            question: "離開 critical section 時，為什麼不一定直接 lock = false？",
            answer: "如果有人正在 waiting，離開者會把 waiting[j] 設成 false 來交棒給下一位，避免大家重新亂搶。"
          },
          {
            question: "這個版本如何滿足 bounded waiting？",
            answer: "等待者會被離開者依循環順序尋找並交棒，因此每個已排隊的 process 不會無限期被跳過。"
          }
        ]
      },
      {
        id: "semaphore-types",
        title: "Semaphore：Binary 與 Counting",
        order: 70,
        status: "已加入",
        shortTitle: "Binary / Counting",
        category: "Semaphore",
        summary:
          "把 semaphore 依照 value 的意義分成 binary semaphore 與 counting semaphore，先分清楚「種類」再看 wait / signal 的實作。",
        estimatedMinutes: 16,
        tags: ["Semaphore", "Binary", "Counting"],
        objectives: [
          "分辨 binary semaphore 與 counting semaphore 的差別",
          "理解 binary semaphore 為什麼常被拿來做互斥",
          "理解 counting semaphore 如何表示多份同類資源",
          "把 semaphore 的種類和 busy waiting / non-busy waiting 的實作方式分開思考"
        ],
        visual: {
          src: "assets/semaphore-types-visual.svg",
          alt: "Binary semaphore is like one key, counting semaphore is like multiple resource tickets.",
          caption: "Binary / Counting 是 semaphore 的分類；Busy / Non-busy waiting 是 wait 等待時的實作策略。"
        },
        sections: [
          {
            heading: "Binary Semaphore：只有一把鑰匙",
            body: "Binary semaphore 的 S.value 只會在 0 和 1 之間變化。你可以把它想成門口只有一把鑰匙：拿到鑰匙的 process 可以進 critical section，沒拿到的人就必須等。因為它一次只放一個人進去，所以很常被拿來做 mutual exclusion。"
          },
          {
            heading: "Counting Semaphore：有好幾張資源票",
            body: "Counting semaphore 的 S.value 可以大於 1，常用來代表目前還剩幾份同類資源。例如系統有 3 台印表機，S.value 一開始就是 3；每個 process 使用一台時執行 wait(S)，用完後 signal(S) 把名額還回去。"
          },
          {
            heading: "不要把分類和實作混在一起",
            body: "Binary / Counting 是問「semaphore 管幾個名額？」；Busy waiting / Non-busy waiting 是問「process 沒拿到名額時怎麼等？」所以 binary semaphore 也可以做成 busy waiting 或 block/wakeup 版本，counting semaphore 也一樣。"
          }
        ],
        pseudocode: `// Binary semaphore: S.value 只會是 0 或 1
Semaphore mutex = 1;

wait(mutex);      // process: 我拿鑰匙進門
critical section
signal(mutex);    // process: 我把鑰匙放回門口


// Counting semaphore: S.value 表示剩幾份資源
Semaphore printer = 3;

wait(printer);    // process: 我領一張印表機票，票數 -1
use one printer
signal(printer);  // process: 我還票，票數 +1`
        ,
        review: [
          "Binary semaphore 適合表達「同時最多一個」的互斥問題。",
          "Counting semaphore 適合表達「同時最多 N 個」的資源數量問題。",
          "Binary / Counting 跟 Busy / Non-busy waiting 是兩個不同維度。"
        ],
        quiz: [
          {
            question: "如果有 5 個相同資源，應該用 binary semaphore 還是 counting semaphore？",
            answer: "Counting semaphore，因為 S.value 可以設成 5，代表目前可用的資源數量。"
          },
          {
            question: "Binary semaphore 一定會 busy waiting 嗎？",
            answer: "不一定。Binary 只是 value 的範圍是 0/1；它仍然可以用 busy waiting 或 block/wakeup 的方式實作。"
          }
        ]
      },
      {
        id: "semaphore-busy-waiting",
        order: 80,
        status: "已加入",
        title: "Semaphore：Busy Waiting 版本",
        shortTitle: "Semaphore Busy Waiting",
        category: "Semaphore",
        summary:
          "用整數 semaphore 搭配 atomic wait() / signal() 控制進入權；等不到資源的 process 會在原地持續檢查，所以會 busy waiting。",
        estimatedMinutes: 20,
        tags: ["Semaphore", "Busy Waiting", "Spin"],
        objectives: [
          "理解 semaphore 的 value 代表可用資源數或通行名額",
          "看懂 busy waiting 版本的 wait() 為什麼會在 while 迴圈中原地等",
          "理解 signal() 如何歸還一個通行名額",
          "能說明這個版本的缺點是浪費 CPU"
        ],
        sections: [
          {
            heading: "Semaphore 是什麼",
            body:
              "Semaphore 可以想成一個管理通行名額的櫃台。value 大於 0 代表還有名額；value 等於 0 代表目前沒有名額，想進入的 process 必須等待。"
          },
          {
            heading: "wait() 的直覺",
            body:
              "wait(S) 像是 process 走到櫃台問：還有票嗎？如果 S <= 0，就一直站在櫃台前反覆問。等到有票時，它拿走一張票，也就是 S--。"
          },
          {
            heading: "signal() 的直覺",
            body:
              "signal(S) 像是 process 離開後把票還給櫃台，也就是 S++。但 busy waiting 版本沒有叫醒機制，等待的人只是自己一直盯著 value 看。"
          },
          {
            heading: "問題",
            body:
              "這個版本的 wait() 很簡單，但等待時 process 還是持續使用 CPU。若等待時間很長，CPU 會被浪費在反覆檢查條件，而不是拿去做其他工作。"
          }
        ],
        pseudocode: `// shared semaphore
semaphore S = 1;

wait(S) {
  while (S <= 0) {
    // 我站在櫃台前一直問：「有票了嗎？有票了嗎？」
    // 這就是 busy waiting：人沒睡，CPU 也一直被我占著
  }

  S--;
  // 終於看到有票，我立刻拿走一張通行證
}

signal(S) {
  S++;
  // 我用完 critical section，把通行證還回櫃台
  // 但我沒有指定誰來拿，等待的人要自己繼續看
}

do {
  wait(S);

  // critical section

  signal(S);

  // remainder section
} while (true);`,
        visual: {
          src: "assets/semaphore-busy-waiting-visual.svg",
          alt: "Busy waiting semaphore 中 process 在櫃台前反覆檢查是否有通行名額",
          caption: "P0 拿走唯一的通行證後 value 變成 0；P1 和 P2 沒有睡眠，而是不斷重新檢查，CPU 就耗在空轉上。"
        },
        simulation: {
          metrics: ["S", "等待方式", "CPU 狀態"],
          processes: ["P0", "P1", "P2"],
          states: [
            { values: ["1", "尚未等待", "正常"], lanes: ["準備 wait(S)", "準備 wait(S)", "remainder section"] },
            { values: ["0", "P1 原地看櫃台", "P1 忙著等"], lanes: ["critical section", "busy waiting", "remainder section"] },
            { values: ["0", "P1 持續問有票嗎", "CPU 被消耗"], lanes: ["仍在使用資源", "一直檢查 S <= 0", "準備 wait(S)"] },
            { values: ["1", "P0 signal(S)", "等待者自己發現"], lanes: ["歸還通行證", "看到 S > 0", "busy waiting"] },
            { values: ["0", "P1 拿到票", "P2 仍忙等"], lanes: ["remainder section", "critical section", "busy waiting"] }
          ]
        },
        review: [
          "wait(S) 等到 S 大於 0 才執行 S--，signal(S) 則執行 S++ 歸還名額。",
          "檢查 S 與 S-- 必須以 atomic 方式完成，否則兩個 process 可能同時拿走同一個名額。",
          "缺點是等待時持續占用 CPU，等待時間越長就浪費越多。"
        ],
        quiz: [
          {
            question: "Busy waiting 版本的 wait(S) 為什麼浪費 CPU？",
            answer: "因為 process 等不到資源時不會睡眠，而是一直執行 while 迴圈檢查 S 是否大於 0。"
          },
          {
            question: "signal(S) 在 busy waiting 版本做了什麼？",
            answer: "它只把 S 加一，表示歸還一個資源或通行名額。"
          },
          {
            question: "S = 1 的 semaphore 常被用來做什麼？",
            answer: "常被當成 binary semaphore 使用，用來保護一次只能一個 process 進入的 critical section。"
          }
        ]
      },
      {
        id: "semaphore-no-busy-waiting",
        order: 90,
        status: "已加入",
        title: "Semaphore：不會 Busy Waiting 的版本",
        shortTitle: "Semaphore Block/Wakeup",
        category: "Semaphore",
        summary:
          "用 waiting queue、block() 與 wakeup() 改寫 wait() / signal()；等不到資源的 process 會睡眠，不再原地空轉。",
        estimatedMinutes: 24,
        tags: ["Semaphore", "Block", "Wakeup"],
        objectives: [
          "理解 semaphore 除了 value，也可以有 waiting queue",
          "看懂 wait() 中 S.value < 0 時為什麼要 block()",
          "看懂 signal() 中 S.value <= 0 時為什麼要 wakeup()",
          "能比較 busy waiting 與 block/wakeup 版本的 wait() / signal() 差異"
        ],
        sections: [
          {
            heading: "核心差異",
            body:
              "不會 busy waiting 的 semaphore 不只存一個 value，還有一條等待佇列。等不到資源的 process 會被放進 queue，然後 block() 交出 CPU。"
          },
          {
            heading: "wait() 的直覺",
            body:
              "wait(S) 像是去櫃台拿票。如果拿完後 S.value 變成負數，代表其實沒有票，櫃台會幫你登記到等待名單，然後請你去旁邊睡覺，不要站在櫃台前一直問。"
          },
          {
            heading: "signal() 的直覺",
            body:
              "signal(S) 像是有人歸還通行證。若 S.value <= 0，代表等待名單裡有人，櫃台就叫醒其中一位，把他移回 ready queue。"
          },
          {
            heading: "value 為負數的意思",
            body:
              "在這個版本中，S.value 可能是負數。負數的大小可以理解成有多少 process 正在等待。例如 S.value = -2，代表有兩個 process 被 block 在 semaphore queue 裡。"
          }
        ],
        pseudocode: `typedef struct {
  int value;
  queue waitingQueue;
} semaphore;

wait(S) {
  S.value--;
  // 我先拿號碼。若結果還 >= 0，代表真的有票，我可以進去

  if (S.value < 0) {
    add this process to S.waitingQueue;
    // 沒票了，我留下名字：「有票時請叫我」

    block();
    // 我去旁邊睡覺，CPU 可以讓給別人，不再原地空轉
  }
}

signal(S) {
  S.value++;
  // 我歸還一張通行證

  if (S.value <= 0) {
    remove process P from S.waitingQueue;
    // 名單上還有人，我挑一位正在睡的同學

    wakeup(P);
    // 叫醒他：輪到你回 ready queue 等 CPU 了
  }
}

do {
  wait(S);

  // critical section

  signal(S);

  // remainder section
} while (true);`,
        visual: {
          src: "assets/semaphore-no-busy-waiting-visual.svg",
          alt: "不會 busy waiting 的 semaphore 使用 waiting queue、block 與 wakeup 管理等待 process",
          caption: "等不到資源的 P1 和 P2 進入 waiting queue 睡眠；有人 signal 時，再用 wakeup() 叫醒其中一位。"
        },
        simulation: {
          metrics: ["S.value", "waitingQueue", "CPU 浪費"],
          processes: ["P0", "P1", "P2"],
          states: [
            { values: ["1", "[]", "無"], lanes: ["準備 wait(S)", "準備 wait(S)", "remainder section"] },
            { values: ["0", "[]", "無"], lanes: ["critical section", "準備 wait(S)", "remainder section"] },
            { values: ["-1", "[P1]", "無，P1 睡眠"], lanes: ["critical section", "blocked", "準備 wait(S)"] },
            { values: ["-2", "[P1, P2]", "無，等待者睡眠"], lanes: ["仍在 critical section", "blocked", "blocked"] },
            { values: ["-1", "[P2]", "wakeup(P1)"], lanes: ["signal(S)", "ready / 被叫醒", "blocked"] },
            { values: ["0", "[]", "wakeup(P2)"], lanes: ["remainder section", "signal(S)", "ready / 被叫醒"] }
          ]
        },
        review: [
          "wait(S) 先執行 S.value--，結果小於 0 就加入 waiting queue 並 block()。",
          "signal(S) 先執行 S.value++，結果小於或等於 0 代表還有人在等，要 wakeup() 其中一位。",
          "S.value 為負數時，絕對值就是正在等待的 process 數量。"
        ],
        quiz: [
          {
            question: "不會 busy waiting 的 wait(S) 在 S.value < 0 時做什麼？",
            answer: "把 process 加入 semaphore 的 waiting queue，然後呼叫 block() 讓它睡眠。"
          },
          {
            question: "signal(S) 為什麼在 S.value <= 0 時要 wakeup 某個 process？",
            answer: "因為 S.value <= 0 表示等待佇列中有人正在等資源，所以歸還資源時要叫醒其中一位。"
          },
          {
            question: "這個版本比 busy waiting 版本好的地方是什麼？",
            answer: "等待者會睡眠並交出 CPU，不會一直空轉檢查條件，因此較不浪費 CPU。"
          }
        ]
      }
    ]
  }
];
