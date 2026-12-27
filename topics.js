window.OS_UNITS = [
  {
    id: "os-structure",
    order: 1,
    title: "作業系統結構",
    shortTitle: "OS 結構",
    summary: "第一章：整理作業系統結構的各個單元概念。",
    topics: [
      {
        id: "os-definition",
        order: 10,
        status: "已加入",
        title: "作業系統的定義",
        shortTitle: "作業系統的定義",
        category: "作業系統概論",
        summary:
          "從電腦系統的四層架構出發，理解作業系統位在使用者程式與硬體之間，負責分配資源、控制程式執行，並提供方便的使用環境。",
        estimatedMinutes: 12,
        tags: ["Computer System", "Resource Allocator", "Control Program", "Kernel"],
        objectives: [
          "說出電腦系統的四個組成部分與彼此的關係",
          "理解作業系統在使用者程式與硬體之間的定位",
          "分辨 resource allocator 與 control program 兩種角色",
          "知道 kernel、system program 與 application program 的差別"
        ],
        sections: [
          {
            heading: "電腦系統的架構",
            body:
              "電腦系統可以分成四個部分，由上到下是：",
            table: {
              headers: ["組成", "說明"],
              rows: [
                [
                  "Users（使用者）",
                  "使用電腦的人、機器或其他電腦"
                ],
                [
                  "Application Programs（應用程式）",
                  "用來解決使用者的問題，例如瀏覽器、編譯器、資料庫"
                ],
                [
                  "Operating System（作業系統）",
                  "管理硬體，並控制與協調各程式對硬體的使用"
                ],
                [
                  "Hardware（硬體）",
                  "提供基本運算資源，例如 CPU、memory、I/O devices"
                ]
              ]
            }
          },
          {
            heading: "什麼是作業系統",
            body:
              "作業系統是介於使用者（及其程式）與硬體之間的一層軟體，負責管理硬體，並提供程式執行的環境。它本身通常不直接完成使用者的工作，而是讓其他程式能順利完成工作。作業系統並沒有一個大家完全公認的定義，常見的說法是從它的角色來描述。"
          },
          {
            heading: "作業系統的兩種定位",
            table: {
              headers: ["比較", "Resource Allocator（資源分配者）", "Control Program（控制程式）"],
              rows: [
                [
                  "關注重點",
                  "有限的資源要怎麼分配",
                  "程式執行與 I/O devices 的運作要怎麼控制"
                ],
                [
                  "要解決的問題",
                  "多個程式同時要求使用 CPU 時間、記憶體、儲存空間、I/O devices",
                  "程式發生錯誤，或不當使用電腦"
                ],
                [
                  "做法",
                  "決定資源分給誰、分多少、用多久",
                  "限制程式能做的事，並控制 I/O 的運作"
                ],
                [
                  "目標",
                  "在需求衝突時兼顧效率與公平",
                  "避免單一程式影響其他程式或整個系統"
                ],
                [
                  "例子",
                  "兩個程式同時要用 CPU，決定誰先執行",
                  "阻止程式任意改寫其他程式的記憶體"
                ]
              ]
            }
          },
          {
            heading: "作業系統的主要功能",
            points: [
              {
                term: "Process 管理",
                text: "建立與結束 process，並安排 CPU 排程"
              },
              {
                term: "Memory 管理",
                text: "決定記憶體空間如何分配與回收"
              },
              {
                term: "檔案與儲存管理",
                text: "管理檔案、目錄與儲存空間"
              },
              {
                term: "I/O 管理",
                text: "控制並協調各種 I/O devices"
              },
              {
                term: "Protection 與 Security",
                text: "控制資源的存取權限，並防範不當使用"
              }
            ],
            note:
              "應用程式需要這些服務時，會透過 system call 向作業系統提出請求。"
          },
          {
            heading: "作業系統的目標",
            points: [
              {
                term: "Convenience（方便）",
                text: "讓電腦方便使用；個人電腦較重視方便與反應速度"
              },
              {
                term: "Efficiency（效率）",
                text: "讓硬體資源有效率地被利用；多人共用的大型系統較重視資源使用率"
              }
            ],
            note:
              "兩者有時需要取捨，例如行動裝置除了方便，還要考慮省電。"
          },
          {
            heading: "Kernel 與其他程式比較",
            body:
              "較狹義的定義認為，作業系統就是 kernel。",
            table: {
              headers: ["比較", "Kernel", "System Program", "Application Program"],
              rows: [
                [
                  "是什麼",
                  "作業系統的核心程式",
                  "隨作業系統提供、協助系統運作的程式",
                  "解決使用者問題的程式"
                ],
                [
                  "屬於 kernel 嗎",
                  "是",
                  "否",
                  "否"
                ],
                [
                  "與系統運作的關係",
                  "開機後一直在執行",
                  "協助系統運作",
                  "與系統本身的運作無關"
                ]
              ]
            }
          }
        ],
        visual: {
          src: "assets/os-definition-visual.svg",
          alt: "電腦系統四層架構圖，由上到下為使用者、應用程式、作業系統與硬體，作業系統扮演資源分配者與控制程式",
          caption:
            "由上到下是使用者、應用程式、作業系統、硬體。應用程式透過 system call 請作業系統提供服務，由作業系統管理底下的硬體資源。"
        },
        review: [
          "電腦系統的四個部分：users、application programs、operating system、hardware。",
          "作業系統位在程式與硬體之間，管理硬體並提供程式執行的環境。",
          "Resource allocator 著重資源怎麼分配；control program 著重程式執行與 I/O 的控制，避免錯誤與不當使用。",
          "兩大目標是 convenience 與 efficiency；狹義的作業系統指一直在執行的 kernel。"
        ],
        quiz: [
          {
            question: "電腦系統由哪四個部分組成？",
            answer: "Users、application programs、operating system、hardware。"
          },
          {
            question: "兩個程式同時要用 CPU，由作業系統決定誰先用，這是哪一種角色？",
            answer: "Resource allocator，因為它在多個需求之間分配有限的 CPU 時間。"
          },
          {
            question: "作業系統阻止程式存取其他程式的記憶體，這主要是哪一種角色？",
            answer: "Control program，因為它在控制程式執行，避免錯誤或不當使用電腦。"
          },
          {
            question: "Kernel 和 system program 有什麼不同？",
            answer:
              "Kernel 是開機後一直在執行的作業系統核心；system program 隨作業系統提供、協助系統運作，但不屬於 kernel。"
          }
        ]
      },
      {
        id: "interrupt",
        order: 20,
        status: "已加入",
        title: "中斷 Interrupt",
        shortTitle: "中斷 Interrupt",
        category: "中斷機制",
        summary:
          "中斷是通知 CPU「有事件需要處理」的機制。依來源可分為硬體中斷與軟體中斷，兩者都會讓控制權轉移到作業系統。",
        estimatedMinutes: 12,
        tags: ["Hardware Interrupt", "Software Interrupt", "Trap", "System Call"],
        objectives: [
          "理解中斷是什麼，以及作業系統為什麼需要它",
          "說出硬體中斷的來源與常見例子",
          "說出軟體中斷（trap）的兩大來源：錯誤與 system call",
          "能從來源與發生時機分辨硬體中斷與軟體中斷"
        ],
        sections: [
          {
            heading: "什麼是中斷",
            body:
              "中斷是一種事件通知機制。當某個事件需要處理時，CPU 會暫停目前正在執行的程式，把控制權交給作業系統，由作業系統處理該事件。現代作業系統是 interrupt-driven（中斷驅動）的：沒有事件時就等待，有事件發生才由中斷觸發它工作。"
          },
          {
            heading: "為什麼需要中斷：Polling 與 Interrupt 比較",
            body:
              "I/O devices 的速度通常遠慢於 CPU，CPU 需要有方法知道裝置何時完成工作。",
            table: {
              headers: ["比較", "Polling（輪詢）", "Interrupt（中斷）"],
              rows: [
                [
                  "誰主動",
                  "CPU 反覆詢問裝置「做完了沒」",
                  "裝置完成後主動通知 CPU"
                ],
                [
                  "等待期間的 CPU",
                  "花時間反覆檢查，可能造成浪費",
                  "可以先執行其他工作"
                ]
              ]
            }
          },
          {
            heading: "硬體中斷與軟體中斷比較",
            table: {
              headers: ["比較", "硬體中斷 Hardware Interrupt", "軟體中斷 Software Interrupt（Trap）"],
              rows: [
                [
                  "來源",
                  "CPU 外部的硬體裝置",
                  "正在執行的程式"
                ],
                [
                  "發生時機",
                  "Asynchronous（非同步）：隨時可能發生，與目前的指令沒有直接關係",
                  "Synchronous（同步）：執行某一道指令的結果"
                ],
                [
                  "目的",
                  "通知 CPU 有裝置事件發生",
                  "回報程式錯誤，或請求作業系統服務"
                ],
                [
                  "常見例子",
                  "磁碟讀寫完成、鍵盤或滑鼠輸入、網路封包抵達、timer 時間到",
                  "除以零、存取不合法的記憶體位址、system call"
                ]
              ]
            },
            note:
              "共同點：兩者都會讓控制權轉移到作業系統。"
          },
          {
            heading: "軟體中斷的兩大來源",
            points: [
              {
                term: "錯誤（Exception）",
                text: "程式執行時出現異常，例如除以零、存取不合法的記憶體位址。CPU 偵測到後把控制權交給作業系統，由它決定如何處理，例如終止該程式。"
              },
              {
                term: "System Call",
                text: "使用者程式不能直接執行受保護的操作，例如讀寫檔案或控制 I/O devices。需要時，程式會執行特殊指令主動進入作業系統，由作業系統代為完成。"
              }
            ]
          },
          {
            heading: "名詞提醒",
            body:
              "不同教材的用詞不完全一致。有些書把 trap 當成軟體中斷的同義詞，有些則把 trap 專指 system call 這類刻意觸發的情況，錯誤則稱為 exception 或 fault。讀題時先看它的來源是外部裝置還是程式本身，比較不會混淆。"
          }
        ],
        visual: {
          src: "assets/interrupt-visual.svg",
          alt: "硬體中斷與軟體中斷的來源對照圖，兩者都會讓 CPU 暫停目前程式並把控制權交給作業系統",
          caption:
            "左邊的硬體中斷來自外部裝置，右邊的軟體中斷來自執行中的程式；兩者最後都會把控制權交給作業系統。"
        },
        review: [
          "中斷讓 CPU 暫停目前的程式，把控制權交給作業系統處理事件。",
          "硬體中斷：由外部裝置發出，非同步，例如 I/O 完成、timer 時間到。",
          "軟體中斷（trap）：由執行中的程式引發，同步，來源是錯誤或 system call。",
          "中斷發生後如何保存狀態、找到對應的處理程式並返回，屬於中斷處理程序，會在下一個單元說明。"
        ],
        quiz: [
          {
            question: "磁碟讀取完成後通知 CPU，屬於哪一種中斷？",
            answer: "硬體中斷，因為訊號來自 CPU 外部的裝置，而且與目前執行的指令沒有直接關係。"
          },
          {
            question: "程式執行除以零，屬於哪一種中斷？",
            answer: "軟體中斷（trap / exception），因為它是正在執行的指令所造成的錯誤。"
          },
          {
            question: "Timer 時間到產生的中斷，是硬體中斷還是軟體中斷？",
            answer: "硬體中斷。Timer 是硬體，時間到時會發出訊號通知 CPU，不是由目前執行的指令引發。"
          },
          {
            question: "為什麼說軟體中斷是同步的，硬體中斷是非同步的？",
            answer:
              "軟體中斷是執行特定指令的結果，發生位置與程式執行直接相關；硬體中斷由外部裝置決定何時發生，可能出現在程式執行的任何時候。"
          }
        ]
      }
    ]
  },
  {
    id: "process-synchronization",
    order: 10,
    title: "行程同步",
    shortTitle: "同步",
    summary: "整理 race condition、critical section、互斥、semaphore、monitor 與經典同步問題等主題。",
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
              "一個 process 通常會依序經過：",
            points: [
              {
                term: "Entry section",
                text: "嘗試取得進入權"
              },
              {
                term: "Critical section",
                text: "操作 shared data"
              },
              {
                term: "Exit section",
                text: "釋放權限"
              },
              {
                term: "Remainder section",
                text: "執行其他不共享資料的工作"
              }
            ]
          },
          {
            heading: "三個同步要求",
            points: [
              {
                term: "Mutual Exclusion",
                text: "同一時間最多只能有一個 process 在 critical section。這是避免 shared data 被同時改壞的基本要求。"
              },
              {
                term: "Progress",
                text: "如果 critical section 沒有人使用，而且有 process 想進入，系統必須能在有限決策中選出下一個進入者，不能被不相關的 process 阻擋。"
              },
              {
                term: "Bounded Waiting",
                text: "Process 提出進入要求後，其他 process 進入 critical section 的次數有上限，避免某個 process 永遠等不到，也就是 starvation。"
              }
            ]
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
            points: [
              {
                term: "Mutual exclusion",
                text: "同一時間最多一個 process 在 critical section。"
              },
              {
                term: "Progress",
                text: "如果 critical section 空著，想進入的 process 不會被無關 process 阻擋。"
              },
              {
                term: "Bounded waiting",
                text: "一個 process 表明想進入後，不會永遠等不到。"
              }
            ]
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
            heading: "基本版與 Bounded Waiting 版比較",
            table: {
              headers: ["比較", "基本版", "Bounded Waiting 版"],
              rows: [
                [
                  "使用的共享變數",
                  "只有一把 lock",
                  "lock 加上 waiting[n]"
                ],
                [
                  "等待方式",
                  "大家自由競爭",
                  "想進入的 process 先舉手登記"
                ],
                [
                  "離開時",
                  "放開 lock，所有等待者一起搶",
                  "沿著順序找下一位等待者並交棒"
                ]
              ]
            }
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
            heading: "先把 semaphore 想成裝通行證的盒子",
            body: "Semaphore 的核心是一個計數器，就像盒子裡剩下幾張通行證。",
            points: [
              { term: "S.value", text: "盒子裡現在有幾張通行證。" },
              { term: "wait(S)", text: "從盒子拿一張。有就拿了繼續走，沒有就要等，所以呼叫 wait 不一定會等待。" },
              { term: "signal(S)", text: "放一張通行證進盒子。" },
              { term: "等待的人", text: "他們是在盒子旁邊等通行證。Semaphore 是盒子和通行證數量，不等於那條等待隊伍。" }
            ]
          },
          {
            heading: "放通行證的人，不必是拿的人",
            body:
              "盒子不認人。假設盒子一開始是空的（S = 0），A 執行 wait(S)，B 做完工作後執行 signal(S)，就能保證 B 的工作先於 A 的下一步。",
            points: [
              { term: "A 先到", text: "盒子是空的，A 要等 B 放進通行證才繼續。" },
              { term: "B 先做完", text: "通行證已經在盒子裡，A 來了直接拿走，不用等。" }
            ]
          },
          {
            heading: "初值：一開始盒子裡放幾張",
            table: {
              headers: ["初值", "盒子的樣子", "效果"],
              rows: [
                ["1", "只有一張", "一次只有一人能通過，用完放回，下一個才能拿（互斥）"],
                ["N，例如 3", "有三張", "最多三人同時通過，例如 3 台印表機"],
                ["0", "空的", "來拿的人要等別人放一張進來（等通知）"]
              ]
            }
          },
          {
            heading: "Binary 與 Counting Semaphore 比較",
            table: {
              headers: ["比較", "Binary Semaphore", "Counting Semaphore"],
              rows: [
                [
                  "S.value 範圍",
                  "只在 0 和 1 之間變化",
                  "可以大於 1"
                ],
                [
                  "直覺",
                  "門口只有一把鑰匙，拿到的人才能進去",
                  "有好幾張資源票，代表目前還剩幾份同類資源"
                ],
                [
                  "常見用途",
                  "一次只放一個 process 進 critical section，做 mutual exclusion",
                  "管理多份同類資源"
                ],
                [
                  "例子",
                  "保護一份 shared data",
                  "3 台印表機：S.value 從 3 開始，使用時 wait(S)，用完後 signal(S)"
                ]
              ]
            }
          },
          {
            heading: "不要把分類和實作混在一起",
            table: {
              headers: ["分類方式", "在問什麼"],
              rows: [
                [
                  "Binary / Counting",
                  "Semaphore 管幾個名額？"
                ],
                [
                  "Busy waiting / Non-busy waiting",
                  "Process 沒拿到名額時怎麼等？"
                ]
              ]
            },
            note:
              "兩種分類互相獨立：binary 和 counting semaphore 都可以做成 busy waiting 或 block/wakeup 版本。"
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
signal(printer);  // process: 我還票，票數 +1


// 初值 0: 盒子一開始是空的，用來等通知
Semaphore S = 0;

// A
wait(S);          // 等 B 放進通行證
繼續下一步

// B
做完工作
signal(S);        // 放一張進盒子，告訴 A 可以繼續了`
        ,
        review: [
          "Semaphore 像裝通行證的盒子：value 是張數，wait 拿一張，signal 放一張。",
          "Binary semaphore 適合表達「同時最多一個」的互斥問題。",
          "Counting semaphore 適合表達「同時最多 N 個」的資源數量問題。",
          "Binary / Counting 跟 Busy / Non-busy waiting 是兩個不同維度。"
        ],
        quiz: [
          {
            question: "S 的初值是 0，如果 B 先 signal(S)，A 之後才 wait(S)，A 會等待嗎？",
            answer: "不會。B 已經放了一張通行證進盒子，S.value 是 1，A 直接拿走就能繼續。"
          },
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
          },
          {
            heading: "用通行證盒子來看",
            table: {
              headers: ["程式碼", "對應的動作"],
              rows: [
                ["while (S &lt;= 0)", "盒子是空的，站在盒子前一直打開來看：有了沒？"],
                ["S--", "看到有通行證，拿走一張"],
                ["S++", "放一張進盒子，但不通知任何人"]
              ]
            },
            note:
              "看到有通行證和拿走它必須不可分割，否則兩個人可能同時看到最後一張，都以為自己拿到了。盒子有通行證時也是誰先搶到就是誰的，不保證順序。"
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
          },
          {
            heading: "用通行證盒子比較兩種等法",
            body: "兩個版本的盒子和通行證都一樣，差別只在盒子空的時候，人怎麼等。",
            table: {
              headers: ["比較", "Busy waiting", "Block / wakeup"],
              rows: [
                ["盒子空的時候", "站在盒子前，一直打開來看", "登記名字，去旁邊睡覺"],
                ["signal(S)", "只放一張進盒子，不通知任何人", "放一張；有人在睡就叫醒一位"],
                ["怎麼知道有通行證", "自己看到的", "被叫醒"],
                ["等待時的 CPU", "一直被占用", "讓給別人用"],
                ["誰先拿到", "誰先搶到就是誰的，不保證順序", "由 waiting queue 決定，例如先到先拿"]
              ]
            },
            note:
              "盒子裡不會有負的通行證，所以 S.value 是負數時，要讀成：盒子是空的，而且有幾個人在等。"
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
      },
      {
        id: "monitor",
        order: 100,
        status: "已加入",
        title: "Monitor：觀念與 Semaphore 實作",
        shortTitle: "Monitor",
        category: "Monitor",
        summary:
          "Monitor 把共享資料和操作它的函式包在一起，保證同一時間只有一個 process 在裡面執行；底層可以用 mutex、next、x_sem 三個 semaphore 做出來。",
        estimatedMinutes: 30,
        tags: ["Monitor", "Condition Variable", "Signal and Wait"],
        objectives: [
          "理解 monitor 如何自動提供 mutual exclusion",
          "理解 condition variable 的 x.wait() 與 x.signal() 在做什麼",
          "能說明 mutex、next、x_sem 三個 semaphore 各自讓誰睡在哪裡",
          "能逐行追蹤 P、Q 之間的使用權如何轉移"
        ],
        sections: [
          {
            heading: "Monitor 是什麼",
            body:
              "用 semaphore 時，每個人都要自己寫對 wait(mutex) 和 signal(mutex)，漏寫或順序寫反就會出錯。Monitor 把共享資料和操作它的函式包在一起，並保證同一時間只有一個 process 在裡面執行，互斥不用自己寫。"
          },
          {
            heading: "用診間來想像",
            body: "把 monitor 想成一間診間，一次只能有一個人在裡面活動。",
            points: [
              { term: "門口排隊", text: "Entry queue，等著進入 monitor 的 process。" },
              { term: "裡面的等候椅", text: "Condition variable x 的 queue，等某個條件成立。" },
              { term: "x.wait()", text: "坐到等候椅上睡著，並讓出診間；不讓出的話，別人進不來，就沒人能叫醒你。" },
              { term: "x.signal()", text: "叫醒椅子上的一個人；如果沒有人在等，就什麼都不做。" }
            ]
          },
          {
            heading: "叫醒別人之後，誰先執行？",
            body: "Q 在 monitor 裡呼叫 x.signal() 叫醒 P，這時兩個都想執行，但只能有一個。本頁的程式碼採用 signal and wait。",
            table: {
              headers: ["做法", "Q（叫醒別人的）", "P（被叫醒的）"],
              rows: [
                ["Signal and wait（Hoare）", "暫停，睡在 next", "立刻接著執行"],
                ["Signal and continue（Mesa）", "繼續執行", "之後重新取得使用權才執行，醒來要再檢查一次條件"]
              ]
            }
          },
          {
            heading: "三個 semaphore，三個睡覺的地方",
            table: {
              headers: ["Semaphore", "初值", "誰睡在這裡", "搭配的計數"],
              rows: [
                ["mutex", "1", "還在門外，想進 monitor 的 process", "無"],
                ["x_sem", "0", "呼叫 x.wait()，等待條件的 process", "x_count"],
                ["next", "0", "呼叫 x.signal() 叫醒別人後，自己暫停的 process", "next_count"]
              ]
            },
            note:
              "x_sem 和 next 初值是 0，所以沒人先 signal 時，一 wait 就會睡著。另外記 count，是因為 semaphore 的操作只有 wait 和 signal，不能直接查詢有沒有人在等。"
          },
          {
            heading: "第 1 步：離開時交出使用權",
            body:
              "函式結尾的 if / else 在問：我要離開了，使用權交給誰？next 裡有人就先交給他，因為他事情做到一半；沒有才 signal(mutex) 開門。走 signal(next) 時不會 signal(mutex)，門仍然鎖著，使用權是直接交到對方手上。"
          },
          {
            heading: "第 2 步：看懂 x.wait()",
            body:
              "順序是：登記 x_count++、交出使用權、睡在 x_sem、醒來後 x_count--。一定要先交出使用權再睡，否則會帶著鎖睡著，別人進不來，也就沒人能叫醒你。"
          },
          {
            heading: "第 3 步：看懂 x.signal()",
            body:
              "有人在等才做事：登記 next_count++、signal(x_sem) 叫醒一個人、自己睡在 next，輪回來後 next_count--。沒人在等時什麼都不做，這和 semaphore 的 signal 不同，不會留下記錄給之後的人用。"
          },
          {
            heading: "第 4 步：跟著模擬走一遍",
            body:
              "下方模擬中，P 要等條件 x，Q 會讓條件成立，R 在門外等。請注意從 Q 叫醒 P，到 P 離開、Q 恢復，mutex 一直是 0，所以 R 不可能插隊。",
            note: "這裡的 mutex 用不會小於 0 的 semaphore 表示；若用 block/wakeup 版本的記法，有人在等時 value 會是負數，但流程相同。"
          }
        ],
        pseudocode: `// 共用變數
semaphore mutex = 1;   // 診間的門
semaphore next = 0;    // 叫醒別人後，自己暫停的地方
int next_count = 0;    // 有幾個人停在 next

// 每個 condition variable x 各有一組
semaphore x_sem = 0;   // x 的等候椅
int x_count = 0;       // 有幾個人在等 x


// 1. 每個 monitor 函式的外殼
wait(mutex);           // 進門

  函式本體

if (next_count > 0)
  signal(next);        // 有人暫停中，讓他先繼續
else
  signal(mutex);       // 沒有，才開門讓外面的人進來


// 2. x.wait()
x_count++;             // 登記：我要等 x

if (next_count > 0)    // 交出使用權，和外殼結尾相同
  signal(next);
else
  signal(mutex);

wait(x_sem);           // 睡在等候椅上
x_count--;             // 被叫醒後，取消登記


// 3. x.signal()
if (x_count > 0) {     // 有人在等才做事
  next_count++;        // 登記：我要暫停了
  signal(x_sem);       // 叫醒一個等 x 的人
  wait(next);          // 自己暫停，讓他先跑
  next_count--;        // 輪回我了，取消登記
}`,
        visual: {
          src: "assets/monitor-visual.svg",
          alt: "Monitor 的三個等待位置：門外的 mutex、等待條件的 x_sem，以及叫醒別人後暫停的 next",
          caption: "實線是去睡覺或進門，虛線是被叫醒後繼續執行。離開的人會先把使用權交給 next，沒人才開放 mutex。"
        },
        simulation: {
          metrics: ["mutex", "x_count", "next_count", "使用權"],
          processes: ["P", "Q", "R"],
          states: [
            { values: ["1", "0", "0", "無"], lanes: ["準備進入", "準備進入", "尚未到達"] },
            { values: ["0", "0", "0", "P"], lanes: ["wait(mutex) 通過，在 monitor 內執行", "準備進入", "尚未到達"] },
            { values: ["1", "1", "0", "無"], lanes: ["x.wait()：signal(mutex) 後睡在 x_sem", "準備進入", "尚未到達"] },
            { values: ["0", "1", "0", "Q"], lanes: ["睡在 x_sem", "wait(mutex) 通過，在 monitor 內執行", "wait(mutex)：在門外等"] },
            { values: ["0", "1", "1", "Q 交給 P"], lanes: ["被 signal(x_sem) 叫醒", "x.signal()：叫醒 P 後睡在 next", "在門外等"] },
            { values: ["0", "0", "1", "P"], lanes: ["x_count--，繼續執行", "睡在 next", "在門外等"] },
            { values: ["0", "0", "1", "P 交給 Q"], lanes: ["離開：next_count > 0，所以 signal(next)", "被 signal(next) 叫醒", "在門外等"] },
            { values: ["0", "0", "0", "Q"], lanes: ["已離開", "next_count--，繼續執行", "在門外等"] },
            { values: ["0", "0", "0", "Q 交給 R"], lanes: ["已離開", "離開：沒人在 next，所以 signal(mutex)", "wait(mutex) 通過，進入 monitor"] }
          ]
        },
        review: [
          "Monitor 保證同一時間只有一個 process 在裡面執行，條件等待則交給 condition variable。",
          "離開或要等待時都要交出使用權：next 優先，沒人才 signal(mutex)。",
          "x.wait()：登記、交出使用權、睡在 x_sem、醒來取消登記。",
          "x.signal()：有人等才叫醒他，然後自己睡在 next；沒人等就沒有任何效果。",
          "追蹤程式碼時，每一步都問：現在使用權在誰手上？"
        ],
        quiz: [
          {
            question: "x.wait() 為什麼要先交出使用權，才執行 wait(x_sem)？",
            answer: "如果先睡著，使用權還在自己手上，其他 process 進不了 monitor，就沒有人能呼叫 x.signal() 叫醒它，會形成死結。"
          },
          {
            question: "semaphore next 是給誰用的？",
            answer: "給呼叫 x.signal() 的 process。它叫醒別人後要讓對方先執行，所以自己暫停在 next。"
          },
          {
            question: "離開 monitor 時執行 signal(next)，為什麼不用再 signal(mutex)？",
            answer: "因為使用權直接交給停在 next 的 process，monitor 內仍然有人。如果同時 signal(mutex)，門外的人也會進來，就破壞互斥了。"
          },
          {
            question: "沒有人在等 x 時，x.signal() 和 semaphore 的 signal() 有什麼不同？",
            answer: "x.signal() 什麼都不做，也不會留下記錄；semaphore 的 signal() 會把 value 加 1，之後的 wait() 可以直接通過。"
          }
        ]
      },
      {
        id: "producer-consumer-semaphore",
        order: 110,
        status: "已加入",
        title: "Producer-Consumer Problem：Semaphore 解法",
        shortTitle: "Producer-Consumer（Semaphore）",
        category: "經典同步問題",
        summary:
          "生產者把資料放進有限大小的 buffer，消費者從中取出。用 empty、full 兩個 counting semaphore 控制「滿了等、空了等」，再用 mutex 保護 buffer。",
        estimatedMinutes: 25,
        tags: ["Producer-Consumer", "Bounded Buffer", "Semaphore"],
        objectives: [
          "說出 producer-consumer problem 要滿足的三個同步條件",
          "說明 empty、full、mutex 各自的初值與用途",
          "理解為什麼 wait 和 signal 分別寫在不同的 process 裡",
          "能解釋兩個 wait 的順序寫反為什麼會 deadlock"
        ],
        sections: [
          {
            heading: "問題是什麼",
            body:
              "Producer 產生資料，Consumer 使用資料，兩者透過一個共用的 buffer 交接。Buffer 只有 n 格，所以又叫 bounded-buffer problem。可以想成麵包店的展示架：師傅把麵包放上架，客人從架上拿走。",
            points: [
              { term: "架子滿了", text: "Producer 必須等，直到有空格。" },
              { term: "架子空了", text: "Consumer 必須等，直到有資料。" },
              { term: "有人正在動架子", text: "其他人必須等，同一時間只能有一個 process 存取 buffer。" }
            ]
          },
          {
            heading: "三個 semaphore 對應三個條件",
            table: {
              headers: ["Semaphore", "初值", "代表什麼", "誰 wait", "誰 signal"],
              rows: [
                ["empty", "n", "還有幾個空格", "Producer，放入前", "Consumer，取出後"],
                ["full", "0", "已有幾格資料", "Consumer，取出前", "Producer，放入後"],
                ["mutex", "1", "能不能動 buffer", "兩者，動 buffer 前", "兩者，動完 buffer 後"]
              ]
            },
            note:
              "一開始 buffer 全空，所以 empty = n、full = 0。注意 empty 數的是空格數，不是「buffer 是否為空」。"
          },
          {
            heading: "同一個 semaphore，由對方來 signal",
            body:
              "mutex 是自己 wait、自己 signal，用來互斥。empty 和 full 則是一方 wait、另一方 signal：Producer 用掉一個空格，要靠 Consumer 取走資料才會把空格還回來。這種用法是在安排先後順序，不是上鎖。"
          },
          {
            heading: "順序寫反會 deadlock",
            body:
              "假設 Producer 先 wait(mutex) 再 wait(empty)，而 buffer 剛好滿了：",
            points: [
              { term: "Producer", text: "已經拿到 mutex，卻因為 empty = 0 而睡著，手上還握著 mutex。" },
              { term: "Consumer", text: "想取出資料讓出空格，卻卡在 wait(mutex)。" },
              { term: "結果", text: "兩邊互相等待，誰都無法繼續，形成 deadlock。" }
            ],
            note:
              "所以要先確認有空格或有資料，最後才拿 mutex。Consumer 先 wait(mutex) 再 wait(full) 也有同樣的問題，發生在 buffer 為空時。兩個 signal 的順序對調則不會 deadlock，因為 signal 不會讓自己睡著。"
          }
        ],
        pseudocode: `// shared data
int n;                 // buffer 的格數
semaphore mutex = 1;   // binary：保護 buffer
semaphore empty = n;   // counting：一開始有 n 個空格
semaphore full = 0;    // counting：一開始有 0 個 item


// Producer
while (true) {
  生產 item nextp;

  wait(empty);         // 有空格嗎？沒有就等
  wait(mutex);
  把 nextp 放入 pool 中的 empty buffer;
  signal(mutex);
  signal(full);        // 多一個 item，通知 Consumer
}


// Consumer
while (true) {
  wait(full);          // 有 item 嗎？沒有就等
  wait(mutex);
  從 pool 中有 item 的 buffer 取出一個放入 nextc;
  signal(mutex);
  signal(empty);       // 多一個空格，通知 Producer

  消耗 item nextc;
}`,
        visual: {
          src: "assets/producer-consumer-semaphore-visual.svg",
          alt: "Producer 放入前 wait(empty)、放入後 signal(full)；Consumer 取出前 wait(full)、取出後 signal(empty)；中間的 buffer 由 mutex 保護",
          caption: "兩邊的 wait 和 signal 剛好交叉：自己等的東西，由對方來補。"
        },
        simulation: {
          metrics: ["empty", "full", "mutex", "buffer（n = 2）"],
          processes: ["Producer", "Consumer"],
          states: [
            { values: ["2", "0", "1", "[空, 空]"], lanes: ["生產 A", "準備取資料"] },
            { values: ["2", "0", "1", "[空, 空]"], lanes: ["生產 A", "wait(full)：沒有資料，睡著"] },
            { values: ["1", "0", "0", "[A, 空]"], lanes: ["wait(empty)、wait(mutex) 通過，放入 A", "睡在 full"] },
            { values: ["1", "0", "1", "[A, 空]"], lanes: ["signal(mutex)、signal(full)：叫醒 Consumer", "被叫醒，這份 full 直接給它，所以 full 仍是 0"] },
            { values: ["1", "0", "0", "[空, 空]"], lanes: ["生產 B", "wait(mutex) 通過，取出 A"] },
            { values: ["2", "0", "1", "[空, 空]"], lanes: ["生產 B", "signal(mutex)、signal(empty)：還回一個空格"] },
            { values: ["0", "2", "1", "[B, C]"], lanes: ["連續放入 B、C，buffer 滿了", "正在使用 A"] },
            { values: ["0", "2", "1", "[B, C]"], lanes: ["wait(empty)：沒有空格，睡著，但沒有握著 mutex", "正在使用 A"] },
            { values: ["0", "1", "0", "[空, C]"], lanes: ["睡在 empty", "wait(full)、wait(mutex) 通過，取出 B"] },
            { values: ["0", "1", "1", "[空, C]"], lanes: ["被叫醒，這個空格直接給它，所以 empty 仍是 0", "signal(mutex)、signal(empty)：叫醒 Producer"] },
            { values: ["0", "1", "0", "[D, C]"], lanes: ["wait(mutex) 通過，放入 D", "正在使用 B"] },
            { values: ["0", "2", "1", "[D, C]"], lanes: ["signal(mutex)、signal(full)", "正在使用 B"] }
          ]
        },
        review: [
          "三個條件：滿了 Producer 等、空了 Consumer 等、存取 buffer 要互斥。",
          "empty = n 數空格，full = 0 數資料，mutex = 1 負責互斥。",
          "empty 和 full 都是自己 wait、對方 signal；mutex 是自己 wait、自己 signal。",
          "先 wait(empty) 或 wait(full)，再 wait(mutex)；寫反可能 deadlock。"
        ],
        quiz: [
          {
            question: "為什麼 empty 初值是 n，full 初值是 0？",
            answer: "一開始 buffer 沒有任何資料，所以有 n 個空格、0 格資料。"
          },
          {
            question: "已經有 empty 和 full 了，為什麼還需要 mutex？",
            answer:
              "empty 和 full 只管數量。若還有 3 個空格，3 個 Producer 可以同時通過 wait(empty)，可能選到同一格而互相覆蓋，所以要用 mutex 保護。"
          },
          {
            question: "Consumer 先 wait(mutex) 再 wait(full)，什麼時候會 deadlock？",
            answer: "Buffer 為空時。Consumer 握著 mutex 睡在 full，Producer 拿不到 mutex 就無法放入資料，也就無法 signal(full)。"
          },
          {
            question: "把 signal(mutex) 和 signal(full) 的順序對調，會出錯嗎？",
            answer: "不會。signal 不會讓自己睡著。只是先 signal(full) 時，被叫醒的 Consumer 可能還要等 mutex 被釋放。"
          }
        ]
      },
      {
        id: "producer-consumer-monitor",
        order: 120,
        status: "已加入",
        title: "Producer-Consumer Problem：Monitor 解法",
        shortTitle: "Producer-Consumer（Monitor）",
        category: "經典同步問題",
        summary:
          "把 buffer 和 insert()、remove() 包進 monitor，互斥自動成立；自己只要用 numItems 檢查數量，並用 full、empty 兩個 condition variable 等待與叫醒。",
        estimatedMinutes: 25,
        tags: ["Producer-Consumer", "Bounded Buffer", "Monitor", "Condition Variable"],
        objectives: [
          "說明 monitor 解法為什麼不需要 mutex",
          "理解 full 與 empty 各是誰在等、誰來叫醒",
          "理解為什麼需要自己用 numItems 記錄資料數量",
          "能比較 semaphore 與 monitor 兩種解法"
        ],
        sections: [
          {
            heading: "先看誰負責什麼",
            body: "問題的三個條件和 semaphore 解法完全相同，只是換人負責。",
            table: {
              headers: ["條件", "Semaphore 解法", "Monitor 解法"],
              rows: [
                ["存取 buffer 要互斥", "自己寫 wait(mutex)、signal(mutex)", "Monitor 自動保證"],
                ["滿了 Producer 要等", "wait(empty)", "檢查 numItems == MAX_ITEMS，成立就 full.wait()"],
                ["空了 Consumer 要等", "wait(full)", "檢查 numItems == 0，成立就 empty.wait()"]
              ]
            }
          },
          {
            heading: "兩個 condition variable",
            body: "名稱代表「我是因為什麼情況而等」。",
            points: [
              { term: "full", text: "因為 buffer 滿了而等。Producer 在這裡等，Consumer 取出資料後叫醒它。" },
              { term: "empty", text: "因為 buffer 空了而等。Consumer 在這裡等，Producer 放入資料後叫醒它。" }
            ]
          },
          {
            heading: "注意：full、empty 和 semaphore 版本意思相反",
            body: "兩種解法用了相同的名稱，但等待的人剛好對調。",
            table: {
              headers: ["名稱", "Semaphore 解法", "Monitor 解法"],
              rows: [
                ["full", "資料的數量，Consumer 執行 wait(full)", "滿了要等的地方，Producer 執行 full.wait()"],
                ["empty", "空格的數量，Producer 執行 wait(empty)", "空了要等的地方，Consumer 執行 empty.wait()"]
              ]
            },
            note: "記法：semaphore 的名稱是「我需要的東西」，condition variable 的名稱是「我遇到的狀況」。"
          },
          {
            heading: "為什麼要自己記 numItems",
            body:
              "Semaphore 本身就有 value，可以記住還剩幾格。Condition variable 沒有數值，只是一條等待的 queue；沒人在等時 signal() 也不會留下記錄。所以要用 numItems 記住數量，先檢查再決定要不要等。"
          },
          {
            heading: "資料放在哪一格？",
            body:
              "Semaphore 解法只寫「放入 empty buffer」，沒有指定哪一格。這裡則用 numItems 兼當索引：資料放在 items[numItems]，取出時先減 1 再讀。另一種常見寫法是用 in、out 兩個索引，記錄下一個要放和要取的位置，取出的順序會不同。",
            table: {
              headers: ["比較", "只用 numItems", "用 in、out"],
              rows: [
                ["依序放入 A、B、C 後，先取出", "C（最後放入的）", "A（最先放入的）"],
                ["順序", "後進先出，像 stack", "先進先出，像 queue"],
                ["缺點", "一直有新資料時，舊資料可能很久都輪不到", "要多維護索引"]
              ]
            },
            note: "同步的部分兩種都正確。如果資料必須照順序處理，例如列印工作，就要用先進先出。"
          },
          {
            heading: "在 monitor 裡睡著，不會 deadlock 嗎？",
            body:
              "不會。full.wait() 會先交出 monitor 的使用權再睡，所以 Consumer 進得來，能取出資料並叫醒 Producer。這和握著 mutex 睡在 wait(empty) 不同，後者不會自動放開 mutex。"
          },
          {
            heading: "用 if 還是 while？",
            body: "取決於 signal() 之後誰先執行。本頁沿用前一個主題的 signal and wait，所以用 if。",
            table: {
              headers: ["做法", "醒來時條件還成立嗎", "寫法"],
              rows: [
                ["Signal and wait（Hoare）", "成立，被叫醒的人立刻接手，中間沒人插隊", "if 就夠"],
                ["Signal and continue（Mesa）", "不一定，重新進入前可能被別人搶先改變", "必須用 while 再檢查一次"]
              ]
            },
            note: "用 while 在兩種做法下都正確。實際系統大多採用 signal and continue，例如 Java 和 Pthreads，所以寫程式時要用 while。"
          },
          {
            heading: "兩種解法比較",
            table: {
              headers: ["比較", "Semaphore", "Monitor"],
              rows: [
                ["互斥", "自己寫", "自動提供"],
                ["記錄數量", "semaphore 的 value", "自己宣告 numItems"],
                ["同步程式碼的位置", "分散在 Producer 和 Consumer", "集中在 monitor 裡"],
                ["沒人等時 signal", "value 加 1，會留下記錄", "沒有任何效果"],
                ["常見錯誤", "wait 順序寫反、漏寫 signal(mutex)", "忘記 signal，或該用 while 卻用 if"]
              ]
            }
          }
        ],
        pseudocode: `monitor bounded_buffer {
  int items[MAX_ITEMS];
  int numItems = 0;          // 目前有幾格資料，也是下一個要放的位置
  condition full, empty;     // 滿了 Producer 等 full，空了 Consumer 等 empty

  void insert(int x) {
    if (numItems == MAX_ITEMS)
      full.wait();           // 滿了：交出使用權並睡著

    items[numItems] = x;     // 放在最後面
    numItems++;

    empty.signal();          // 有資料了，叫醒一個 Consumer
  }

  int remove() {
    if (numItems == 0)
      empty.wait();          // 空了：交出使用權並睡著

    numItems--;              // 先減 1，才會指到最後一格資料
    int x = items[numItems];

    full.signal();           // 有空格了，叫醒一個 Producer
    return x;
  }
}

bounded_buffer pc;           // 所有 process 共用這一個


// Producer
while (true) {
  生產 item nextp;
  pc.insert(nextp);          // 不用寫任何 wait / signal
}


// Consumer
while (true) {
  nextc = pc.remove();
  消耗 item nextc;
}`,
        visual: {
          src: "assets/producer-consumer-monitor-visual.svg",
          alt: "Monitor 內有 buffer 與 numItems，Producer 呼叫 insert()，滿了就在 full 等；Consumer 呼叫 remove()，空了就在 empty 等",
          caption: "Producer 和 Consumer 只呼叫函式，等待和叫醒都在 monitor 裡面完成。"
        },
        simulation: {
          metrics: ["numItems（MAX_ITEMS = 1）", "buffer", "在 full 等", "在 empty 等", "使用權"],
          processes: ["Producer", "Consumer"],
          states: [
            { values: ["0", "空", "無", "無", "無"], lanes: ["生產 A", "準備呼叫 remove()"] },
            { values: ["0", "空", "無", "無", "Consumer"], lanes: ["生產 A", "進入 remove()，發現 numItems == 0"] },
            { values: ["0", "空", "無", "Consumer", "無"], lanes: ["準備呼叫 insert(A)", "empty.wait()：交出使用權後睡著"] },
            { values: ["1", "A", "無", "Consumer", "Producer"], lanes: ["進入 insert(A)，放入 A，numItems++", "睡在 empty"] },
            { values: ["1", "A", "無", "無", "Producer 交給 Consumer"], lanes: ["empty.signal()：叫醒 Consumer，自己暫停", "被叫醒"] },
            { values: ["0", "空", "無", "無", "Consumer"], lanes: ["暫停中", "從 wait() 後面繼續，取出 A，numItems--"] },
            { values: ["0", "空", "無", "無", "Consumer 交給 Producer"], lanes: ["恢復執行", "full.signal() 沒人在等，無效果；離開"] },
            { values: ["1", "B", "無", "無", "Producer"], lanes: ["離開後再次進入 insert(B)，放入 B", "正在使用 A"] },
            { values: ["1", "B", "Producer", "無", "無"], lanes: ["離開後呼叫 insert(C)，numItems == MAX_ITEMS，full.wait() 睡著", "正在使用 A"] },
            { values: ["0", "空", "Producer", "無", "Consumer"], lanes: ["睡在 full", "進入 remove()，取出 B，numItems--"] },
            { values: ["0", "空", "無", "無", "Consumer 交給 Producer"], lanes: ["被叫醒", "full.signal()：叫醒 Producer，自己暫停"] },
            { values: ["1", "C", "無", "無", "Producer"], lanes: ["從 wait() 後面繼續，放入 C，numItems++", "暫停中"] },
            { values: ["1", "C", "無", "無", "Producer 交給 Consumer"], lanes: ["empty.signal() 沒人在等，無效果；離開", "恢復執行，帶著 B 離開"] }
          ]
        },
        review: [
          "互斥由 monitor 保證，自己只處理「滿了等、空了等」。",
          "Producer 在 full 等、signal empty；Consumer 在 empty 等、signal full。",
          "Condition variable 不會記數，所以要用 numItems 判斷。",
          "Signal and wait 用 if 就夠；signal and continue 必須用 while。"
        ],
        quiz: [
          {
            question: "Monitor 解法為什麼不需要 mutex？",
            answer: "Monitor 保證同一時間只有一個 process 在裡面執行，而 buffer 只能透過 insert() 和 remove() 存取，所以已經互斥。"
          },
          {
            question: "Producer 在 insert() 裡面睡著，Consumer 還進得去 monitor 嗎？",
            answer: "可以。full.wait() 會先交出使用權再睡，Consumer 才能進去取資料並叫醒它。"
          },
          {
            question: "為什麼每次放入資料都呼叫 empty.signal()，不先檢查有沒有人在等？",
            answer: "沒人在等時，condition variable 的 signal() 沒有任何效果，所以直接呼叫也不會出錯。"
          },
          {
            question: "在 signal and continue 下，remove() 用 if 可能出什麼錯？",
            answer:
              "Consumer 1 被叫醒後、重新進入前，Consumer 2 可能先把唯一的資料拿走。Consumer 1 若不重新檢查 numItems，就會從空的 buffer 取資料。"
          }
        ]
      },
      {
        id: "readers-writers-readers-first",
        order: 130,
        status: "已加入",
        title: "Readers-Writers Problem：Readers First（Semaphore）",
        shortTitle: "Readers-Writers（Readers First）",
        category: "經典同步問題",
        summary:
          "多個 reader 可以同時讀，writer 必須獨占。用 readcount 記錄正在讀的人數，由第一個 reader 擋住 writer，最後一個 reader 放行；代價是 writer 可能 starvation。",
        estimatedMinutes: 25,
        tags: ["Readers-Writers", "Readers First", "Semaphore", "Starvation"],
        objectives: [
          "說出 reader 與 writer 之間哪些組合可以同時進行",
          "說明 wrt、mutex、readcount 各自的初值與用途",
          "理解為什麼只有第一個和最後一個 reader 要處理 wrt",
          "能解釋 Readers First 為什麼會讓 writer starvation"
        ],
        sections: [
          {
            heading: "問題是什麼",
            body:
              "多個 process 共用一份資料。Reader 只讀不改，writer 會修改。只讀不會互相影響，所以可以一起讀；只要有人在寫，其他人都不能碰。",
            table: {
              headers: ["同時進行", "可以嗎", "原因"],
              rows: [
                ["Reader + Reader", "可以", "大家都沒有修改資料"],
                ["Reader + Writer", "不行", "可能讀到改一半的資料"],
                ["Writer + Writer", "不行", "修改可能互相覆蓋"]
              ]
            },
            note: "如果只用一個 mutex 把讀和寫都鎖起來，結果也正確，但 reader 就不能一起讀，白白浪費時間。"
          },
          {
            heading: "Readers First 是什麼意思",
            body:
              "只要已經有 reader 在讀，後來的 reader 就能直接加入，不管有沒有 writer 正在等。Writer 要等到所有 reader 都離開才能寫。它不代表 reader 可以打斷正在寫的 writer。"
          },
          {
            heading: "三個共用變數",
            table: {
              headers: ["變數", "初值", "用途", "誰會用到"],
              rows: [
                ["wrt（semaphore）", "1", "資料的使用權：一個 writer，或一整群 reader", "Writer、第一個與最後一個 reader"],
                ["readcount（int）", "0", "目前登記要讀的 reader 人數", "所有 reader"],
                ["mutex（semaphore）", "1", "保護 readcount", "所有 reader"]
              ]
            },
            note: "課本的名稱可能不同，例如 wrt 也常寫成 rw_mutex 或 db。"
          },
          {
            heading: "用閱覽室的燈來想像",
            body: "閱覽室開著燈，writer 就不能進去。",
            points: [
              { term: "第一個 reader", text: "進門時開燈，也就是 wait(wrt)，擋住 writer。" },
              { term: "中間的 reader", text: "燈已經亮了，直接進出，只要更新人數。" },
              { term: "最後一個 reader", text: "離開時關燈，也就是 signal(wrt)，讓 writer 可以進去。" }
            ],
            note: "所以 wrt 是整群 reader 共用的：拿的人是第一個 reader，還的人是最後一個，兩者不一定是同一個 process。"
          },
          {
            heading: "mutex 保護的是 readcount，不是資料",
            body:
              "改人數和判斷「我是不是第一個」必須一次做完。如果沒有 mutex，兩個 reader 可能同時加 1，結果都看到 readcount 是 2，沒有人執行 wait(wrt)，writer 就可能在有人讀的時候進來。",
            note: "讀資料時已經 signal(mutex)，所以大家才能一起讀。如果握著 mutex 讀，一次就只剩一個 reader。"
          },
          {
            heading: "Writer 正在寫時，reader 等在哪裡",
            body: "都進不去，但等的地方不同。",
            points: [
              { term: "第一個 reader", text: "睡在 wrt，而且手上還握著 mutex。" },
              { term: "後面的 reader", text: "睡在 mutex，因為第一個 reader 還沒放開。" }
            ],
            note:
              "握著 mutex 睡著，為什麼不會 deadlock？因為 writer 完全不用 mutex，寫完就能 signal(wrt) 叫醒第一個 reader。這和 producer-consumer 不同，那裡負責叫醒的人也需要 mutex。"
          },
          {
            heading: "缺點：writer 可能 starvation",
            body:
              "只有 readcount 變成 0，writer 才有機會。如果一直有新的 reader 在前一個離開之前加入，readcount 就永遠不會是 0，writer 會無限期等下去。這是 starvation，不是 deadlock，因為 reader 仍然持續在執行。"
          }
        ],
        pseudocode: `// 共用變數
semaphore wrt = 1;     // 資料的使用權
semaphore mutex = 1;   // 保護 readcount
int readcount = 0;     // 目前有幾個 reader


// Writer
do {
  wait(wrt);           // 要獨占，有人在讀或寫就睡

  寫入資料

  signal(wrt);
} while (true);


// Reader
do {
  // 1. 進門登記
  wait(mutex);
  readcount++;
  if (readcount == 1)  // 我是第一個，負責擋住 writer
    wait(wrt);
  signal(mutex);

  讀取資料             // 沒有握著 mutex，大家可以一起讀

  // 2. 離開登記
  wait(mutex);
  readcount--;
  if (readcount == 0)  // 我是最後一個，負責放行 writer
    signal(wrt);
  signal(mutex);
} while (true);`,
        visual: {
          src: "assets/readers-writers-visual.svg",
          alt: "多個 reader 一起讀取共用資料，wrt 由整群 reader 共用；writer 在 wait(wrt) 等待，直到最後一個 reader 離開",
          caption: "wrt 不是在一個 process 手上，而是「一整群 reader」或「一個 writer」二選一。"
        },
        simulation: {
          metrics: ["wrt", "mutex", "readcount", "正在使用資料"],
          processes: ["R1", "R2", "R3", "W"],
          states: [
            { values: ["1", "1", "0", "無"], lanes: ["準備讀", "尚未到達", "尚未到達", "尚未到達"] },
            { values: ["0", "0", "1", "無"], lanes: ["readcount 變成 1，是第一個：wait(wrt) 通過", "尚未到達", "尚未到達", "尚未到達"] },
            { values: ["0", "1", "1", "R1"], lanes: ["signal(mutex)，開始讀", "尚未到達", "尚未到達", "尚未到達"] },
            { values: ["0", "1", "1", "R1"], lanes: ["讀取中", "尚未到達", "尚未到達", "wait(wrt)：有人在讀，睡著"] },
            { values: ["0", "1", "2", "R1、R2"], lanes: ["讀取中", "readcount 變成 2，不是第一個，直接加入", "尚未到達", "比 R2 早到，仍睡在 wrt"] },
            { values: ["0", "1", "1", "R2"], lanes: ["離開：readcount 變成 1，不是最後一個", "讀取中", "尚未到達", "睡在 wrt"] },
            { values: ["0", "1", "2", "R2、R3"], lanes: ["已離開", "讀取中", "readcount 變成 2，直接加入", "又被插隊，仍睡在 wrt"] },
            { values: ["0", "1", "1", "R3"], lanes: ["已離開", "離開：readcount 變成 1", "讀取中", "睡在 wrt"] },
            { values: ["0", "1", "0", "W"], lanes: ["已離開", "已離開", "readcount 變成 0，是最後一個：signal(wrt) 後離開", "被叫醒，wrt 直接給它，開始寫"] },
            { values: ["0", "0", "1", "W"], lanes: ["又想讀：是第一個，wait(wrt) 睡著，還握著 mutex", "已離開", "已離開", "寫入中"] },
            { values: ["0", "0", "1", "W"], lanes: ["睡在 wrt", "又想讀：wait(mutex) 睡著", "已離開", "寫入中"] },
            { values: ["0", "0", "1", "無"], lanes: ["被叫醒，wrt 直接給它", "睡在 mutex", "已離開", "寫完，signal(wrt)"] },
            { values: ["0", "1", "2", "R1、R2"], lanes: ["signal(mutex) 叫醒 R2，開始讀", "readcount 變成 2，一起讀", "已離開", "已離開"] }
          ]
        },
        review: [
          "Reader 可以一起讀；只要牽涉 writer，就必須獨占。",
          "wrt = 1 管資料的使用權，mutex = 1 保護 readcount，readcount = 0 記人數。",
          "第一個 reader 執行 wait(wrt)，最後一個 reader 執行 signal(wrt)，中間的都不碰 wrt。",
          "Readers First 的代價是 writer 可能 starvation。"
        ],
        quiz: [
          {
            question: "為什麼只有 readcount == 1 時才執行 wait(wrt)？",
            answer: "第一個 reader 已經替整群人拿到使用權。如果每個 reader 都執行 wait(wrt)，第二個就會睡著，無法一起讀。"
          },
          {
            question: "Writer 正在寫，這時來了 5 個 reader，它們各等在哪裡？",
            answer: "1 個睡在 wrt，其他 4 個睡在 mutex。"
          },
          {
            question: "R1 正在讀，W 在等，這時 R2 來了，誰先使用資料？",
            answer: "R2 可以直接加入一起讀。W 雖然比較早到，仍要等所有 reader 離開。"
          },
          {
            question: "第一個 reader 握著 mutex 睡在 wrt，為什麼不會 deadlock？",
            answer: "Writer 不需要 mutex，寫完就會 signal(wrt) 叫醒它，之後它會 signal(mutex) 讓其他 reader 繼續。"
          },
          {
            question: "這個版本中，writer 的問題是 deadlock 還是 starvation？",
            answer: "Starvation。Reader 仍然持續在執行，只是 writer 可能一直輪不到。"
          }
        ]
      },
      {
        id: "dining-philosophers-semaphore",
        order: 140,
        status: "已加入",
        title: "Dining-Philosophers Problem：Semaphore 解法",
        shortTitle: "Dining-Philosophers（Semaphore）",
        category: "經典同步問題",
        summary:
          "五位哲學家圍坐一圈，相鄰兩人共用一支筷子，要拿到左右兩支才能吃。每支筷子用一個 semaphore 表示就能互斥，但五人同時先拿左邊時會 deadlock，需要額外的限制來避免。",
        estimatedMinutes: 25,
        tags: ["Dining-Philosophers", "Semaphore", "Deadlock", "Circular Wait"],
        objectives: [
          "說明哲學家與筷子各自代表什麼",
          "看懂 chopstick[i] 與 chopstick[(i + 1) % 5] 的意思",
          "逐步說明基本版為什麼會 deadlock",
          "說出三種避免 deadlock 的做法與原因"
        ],
        sections: [
          {
            heading: "問題是什麼",
            body:
              "五位哲學家圍著圓桌，每兩人之間放一支筷子，總共只有五支。哲學家只做兩件事：思考和吃飯。吃飯要同時拿到左右兩支筷子，吃完再放回去。",
            points: [
              { term: "哲學家", text: "代表 process。" },
              { term: "筷子", text: "代表一次只能給一個 process 使用的資源。" },
              { term: "想解決的問題", text: "每個 process 都需要多個資源時，怎麼分配才不會卡死。" }
            ],
            note: "相鄰的兩人共用一支筷子，不能同時吃。所以五個人最多只有兩個人能同時吃。"
          },
          {
            heading: "每支筷子一個 semaphore",
            body:
              "筷子一次只能給一個人用，所以宣告 chopstick[5]，每個初值都是 1。拿筷子是 wait，放下是 signal。",
            table: {
              headers: ["哲學家", "左邊 chopstick[i]", "右邊 chopstick[(i + 1) % 5]"],
              rows: [
                ["P0", "0", "1"],
                ["P1", "1", "2"],
                ["P2", "2", "3"],
                ["P3", "3", "4"],
                ["P4", "4", "0（繞回第一支）"]
              ]
            },
            note: "% 5 是因為圍成一圈：P4 的右邊是第 0 支。"
          },
          {
            heading: "基本版為什麼會 deadlock",
            body: "基本版保證相鄰的人不會同時吃，互斥是正確的。問題出在五個人同時肚子餓：",
            points: [
              { term: "第 1 步", text: "每個人都拿起左邊的筷子，五支全部被拿走。" },
              { term: "第 2 步", text: "每個人都等右邊那支，但它正在鄰居手上。" },
              { term: "結果", text: "沒有人吃得到，也就沒有人會放下筷子，全部永遠等下去。" }
            ],
            note: "P0 等 P1、P1 等 P2，一路等到 P4 又等 P0，繞成一圈，這叫 circular wait。"
          },
          {
            heading: "三種避免 deadlock 的做法",
            table: {
              headers: ["做法", "怎麼做", "為什麼有效"],
              rows: [
                [
                  "最多 4 人同時拿筷子",
                  "加一個 semaphore room = 4，拿筷子前先 wait(room)",
                  "4 個人分 5 支筷子，至少有一人能拿到兩支"
                ],
                [
                  "兩支都能拿時才拿",
                  "在 critical section 裡檢查並一次拿兩支",
                  "不會有人拿著一支等另一支"
                ],
                [
                  "奇偶數順序不同",
                  "奇數號先左後右，偶數號先右後左",
                  "不會所有人都往同一個方向等，繞不成一圈"
                ]
              ]
            },
            note: "下方的程式碼示範第一種和第三種。模擬則先跑基本版到 deadlock，再用 room = 4 重跑一次。"
          },
          {
            heading: "沒有 deadlock，不代表沒有 starvation",
            body:
              "Deadlock 是全部的人都卡住。Starvation 是別人都能吃，只有某個人一直輪不到，例如左右鄰居輪流吃。避免 deadlock 之後，會不會 starvation 還要看 semaphore 叫醒等待者的順序；先到先叫醒會比較公平。"
          }
        ],
        pseudocode: `// 共用變數
semaphore chopstick[5] = {1, 1, 1, 1, 1};


// 基本版：哲學家 i（可能 deadlock）
do {
  思考

  wait(chopstick[i]);            // 拿左邊
  wait(chopstick[(i + 1) % 5]);  // 拿右邊，可能握著左邊睡著

  吃飯

  signal(chopstick[i]);          // 放下左邊
  signal(chopstick[(i + 1) % 5]);  // 放下右邊
} while (true);


// 修正一：最多 4 人同時拿筷子
semaphore room = 4;

do {
  思考

  wait(room);                    // 第 5 個人在這裡等，手上沒有筷子
  wait(chopstick[i]);
  wait(chopstick[(i + 1) % 5]);

  吃飯

  signal(chopstick[i]);
  signal(chopstick[(i + 1) % 5]);
  signal(room);                  // 離開，讓等待的人進來
} while (true);


// 修正二：奇偶數拿的順序不同
do {
  思考

  if (i % 2 == 1) {              // 奇數：先左後右
    wait(chopstick[i]);
    wait(chopstick[(i + 1) % 5]);
  } else {                       // 偶數：先右後左
    wait(chopstick[(i + 1) % 5]);
    wait(chopstick[i]);
  }

  吃飯

  signal(chopstick[i]);          // 放下的順序不影響
  signal(chopstick[(i + 1) % 5]);
} while (true);`,
        visual: {
          src: "assets/dining-philosophers-visual.svg",
          alt: "五位哲學家圍著圓桌，每人都拿著左邊的筷子，並等待右邊鄰居手上的筷子，形成循環等待",
          caption: "Deadlock 的瞬間：每個人都握著左邊那支，等右邊那支，等待的方向剛好繞成一圈。"
        },
        simulation: {
          metrics: ["版本", "chopstick[0～4]", "room"],
          processes: ["P0", "P1", "P2", "P3", "P4"],
          states: [
            { values: ["基本版", "1 1 1 1 1", "未使用"], lanes: ["思考", "思考", "思考", "思考", "思考"] },
            { values: ["基本版", "0 0 1 1 1", "未使用"], lanes: ["拿到 0、1，吃飯", "思考", "思考", "思考", "思考"] },
            { values: ["基本版", "0 0 0 0 1", "未使用"], lanes: ["吃飯", "思考", "拿到 2、3，吃飯（不相鄰，可同時吃）", "思考", "思考"] },
            { values: ["基本版", "0 0 0 0 1", "未使用"], lanes: ["吃飯", "wait(chopstick[1])：P0 在用，睡著", "吃飯", "思考", "思考"] },
            { values: ["基本版", "1 0 0 0 1", "未使用"], lanes: ["放下 0、1，思考", "拿到 1，再等 2，睡著", "吃飯", "思考", "思考"] },
            { values: ["基本版", "1 0 0 1 1", "未使用"], lanes: ["思考", "拿到 2，吃飯", "放下 2、3，思考", "思考", "思考"] },
            { values: ["基本版", "1 1 1 1 1", "未使用"], lanes: ["思考", "放下 1、2，思考", "思考", "思考", "思考"] },
            { values: ["基本版", "0 0 0 0 0", "未使用"], lanes: ["同時餓了，拿到左邊 0", "拿到左邊 1", "拿到左邊 2", "拿到左邊 3", "拿到左邊 4"] },
            { values: ["基本版：deadlock", "0 0 0 0 0", "未使用"], lanes: ["握著 0，等 P1 的 1", "握著 1，等 P2 的 2", "握著 2，等 P3 的 3", "握著 3，等 P4 的 4", "握著 4，等 P0 的 0"] },
            { values: ["room = 4，重新開始", "1 1 1 1 1", "4"], lanes: ["同時餓了", "同時餓了", "同時餓了", "同時餓了", "同時餓了"] },
            { values: ["room = 4", "0 0 0 0 1", "0"], lanes: ["wait(room) 通過，拿到左邊 0", "wait(room) 通過，拿到左邊 1", "wait(room) 通過，拿到左邊 2", "wait(room) 通過，拿到左邊 3", "wait(room)：滿 4 人，睡著，手上沒有筷子"] },
            { values: ["room = 4", "0 0 0 0 0", "0"], lanes: ["等 1", "等 2", "等 3", "右邊的 4 沒人拿，拿到後吃飯", "睡在 room"] },
            { values: ["room = 4", "0 0 0 0 1", "0"], lanes: ["等 1", "等 2", "拿到 3，吃飯", "放下 3、4，signal(room)，思考", "被叫醒，名額直接給它"] },
            { values: ["room = 4", "0 0 0 0 0", "0"], lanes: ["等 1", "等 2", "吃飯", "思考", "拿到左邊 4，等 0"] },
            { values: ["room = 4", "0 0 0 1 0", "1"], lanes: ["等 1", "拿到 2，吃飯", "放下 2、3，signal(room)，思考", "思考", "等 0"] },
            { values: ["room = 4", "0 0 1 1 0", "2"], lanes: ["拿到 1，吃飯", "放下 1、2，signal(room)，思考", "思考", "思考", "等 0"] },
            { values: ["room = 4", "0 1 1 1 0", "3"], lanes: ["放下 0、1，signal(room)，思考", "思考", "思考", "思考", "拿到 0，吃飯"] },
            { values: ["room = 4：全部吃過", "1 1 1 1 1", "4"], lanes: ["思考", "思考", "思考", "思考", "放下 4、0，signal(room)，思考"] }
          ]
        },
        review: [
          "每支筷子是一個初值為 1 的 semaphore，哲學家 i 需要 chopstick[i] 和 chopstick[(i + 1) % 5]。",
          "基本版能保證互斥，但五人同時先拿左邊時會 deadlock。",
          "Deadlock 的原因是每個人都握著一支、等另一支，而且等待繞成一圈。",
          "修正方法：最多 4 人同時拿、兩支都能拿時才拿、奇偶數順序不同。"
        ],
        quiz: [
          {
            question: "為什麼筷子的 semaphore 初值是 1？",
            answer: "每支筷子只有一份，一次只能給一個人用。wait 之後變成 0，另一個人就要等。"
          },
          {
            question: "基本版有沒有違反互斥？",
            answer: "沒有。同一支筷子不會同時在兩個人手上，相鄰的人也不會同時吃。它的問題是可能 deadlock。"
          },
          {
            question: "為什麼限制最多 4 人同時拿筷子，就不會 deadlock？",
            answer: "就算 4 個人各拿一支，桌上還剩一支，一定有人能拿到第二支。他吃完放下，其他人就能繼續。"
          },
          {
            question: "如果 5 個人都改成先拿右邊、再拿左邊，能避免 deadlock 嗎？",
            answer: "不能。所有人的方向仍然相同，只是改成大家都握著右邊等左邊，一樣會繞成一圈。必須有人的順序和別人不同。"
          },
          {
            question: "先 signal 左邊或先 signal 右邊，會影響 deadlock 嗎？",
            answer: "不會。signal 不會讓自己睡著，會造成問題的是 wait 的順序。"
          }
        ]
      }
    ]
  }
];
