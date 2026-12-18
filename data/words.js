(function () {
  const word = (data) => ({ status: "ready", ...data });

  window.MVCOS_WORDS = [
    word({
      id: "word-31",
      order: 31,
      word: "accept",
      partOfSpeech: "v.",
      meaningZh: "接受",
      meaningEn: "to take or receive something offered",
      coreIdea: "把事物拿向自己",
      story: "ac- 是朝向，cept 是拿、接收。別人把東西遞過來，你把它拿向自己，就是 accept。先看見『朝自己接過來』的動作，再記中文意思。",
      morphemes: [
        { role: "字首 prefix", form: "ac-", meaning: "to, toward 朝向" },
        { role: "字根 root", form: "cept", meaning: "take, receive 拿、接收" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/31-accept.webp", label: "核心圖｜accept" },
      extensionImages: [
        { src: "assets/images/extensions/31-cept-ceive-cip.webp", label: "字族圖｜cept・ceive・cip" }
      ],
      familyWords: ["accept", "except", "concept", "receive", "receptionist", "capable", "capacity", "capture", "participate", "participant"],
      quiz: {
        prompt: "accept 為什麼有『接受』的意思？",
        options: ["把東西拿向自己", "把東西丟回去", "預先說出答案"],
        answer: "把東西拿向自己",
        explanation: "ac- 表示朝向，cept 表示拿、接收。"
      },
      teacherNote: "先做接東西的手勢，再帶學生讀 ac → cept；延伸比較 receive、except、concept。"
    }),
    word({
      id: "word-32",
      order: 32,
      word: "multiply",
      partOfSpeech: "v.",
      meaningZh: "乘；增加",
      meaningEn: "to increase in number or calculate a product",
      coreIdea: "許多層反覆摺疊，數量愈來愈多",
      story: "multi- 是多，ply 是折、疊。想像一張紙反覆摺疊，每摺一次層數就增加，這就是 multiply 的『乘、增加』畫面。",
      morphemes: [
        { role: "字首 prefix", form: "multi-", meaning: "many, much 多、許多" },
        { role: "字根 root", form: "ply / plic", meaning: "fold 折、疊" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/32-multiply.webp", label: "核心圖｜multiply" },
      extensionImages: [
        { src: "assets/images/core/32-multiply-mobase.webp", label: "核心圖補充｜multiply" },
        { src: "assets/images/extensions/32-ply-plic.webp", label: "字族圖｜ply・plic" }
      ],
      familyWords: ["multiply", "multiplication", "multiple", "multimedia", "multicultural", "duplicate", "apply", "application", "applicant", "imply", "complicated"],
      quiz: {
        prompt: "multiply 中的 ply / plic 核心畫面是什麼？",
        options: ["折、疊", "看、觀察", "握住、保持"],
        answer: "折、疊",
        explanation: "multi- 是多，ply / plic 是折疊；多重摺疊形成乘與增加。"
      },
      teacherNote: "用摺紙層數增加示範 multiply；再連到 multiple、apply、complicated。"
    }),
    word({
      id: "word-33",
      order: 33,
      word: "promote",
      relatedForm: "promotion",
      partOfSpeech: "v. / n.",
      meaningZh: "促進、晉升／晉升、促銷",
      meaningEn: "to move forward; the act or result of moving forward",
      coreIdea: "把人、商品或事情向前推",
      story: "pro- 是向前，mot / mov 是移動、推動。把一個人往前推到更高職位是晉升；把商品往消費者面前推是促銷。promotion 再加上 -ion，表示這個動作或結果。",
      morphemes: [
        { role: "字首 prefix", form: "pro-", meaning: "forward 向前" },
        { role: "字根 root", form: "mot / mov / mob", meaning: "move 移動、推動" },
        { role: "字尾 suffix", form: "-ion", meaning: "action / result 動作或結果" }
      ],
      coreImage: { src: "assets/images/core/33-promote.webp", label: "核心圖｜promote" },
      extensionImages: [
        { src: "assets/images/extensions/33-mot-mov-mob.webp", label: "字族圖｜mot・mov・mob" }
      ],
      familyWords: ["promote", "promotion", "motion", "movement", "motivate", "remove", "mobile", "automobile"],
      quiz: {
        prompt: "promotion 的核心動作是哪一個？",
        options: ["向前推動", "向內觀看", "向外清空"],
        answer: "向前推動",
        explanation: "pro- 是向前，mot 是移動、推動，-ion 把動作變成名詞。"
      },
      teacherNote: "同時呈現 promote 與 promotion，讓學生看見動詞到名詞的形態變化。"
    }),
    word({
      id: "word-34",
      order: 34,
      word: "uniform",
      partOfSpeech: "adj. / n.",
      meaningZh: "一致的；制服",
      meaningEn: "having one form; clothing with a shared form",
      coreIdea: "每個人都呈現同一種形態",
      story: "uni- 是一個、單一，form 是形狀、形式。大家都穿成同一個樣子，就是 uniform；抽象地說，事物保持相同形式，就是一致的。",
      morphemes: [
        { role: "字首 prefix", form: "uni-", meaning: "one 單一、一個" },
        { role: "字根 root", form: "form", meaning: "shape, form 形狀、形式" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/34-uniform.webp", label: "核心圖｜uniform" },
      extensionImages: [
        { src: "assets/images/extensions/34-form.webp", label: "字族圖｜form" },
        { src: "assets/images/extensions/34-uni.webp", label: "字首圖｜uni-（一、單一）", words: ["unit", "unite", "uniform", "unique", "universe", "university"] }
      ],
      familyWords: ["uniform", "unit", "unite", "unique", "universe", "university", "form", "formal", "inform", "information", "reform", "transform", "transformation"],
      quiz: {
        prompt: "uniform 最直接的字根畫面是什麼？",
        options: ["同一種形態", "許多次折疊", "向外施壓"],
        answer: "同一種形態",
        explanation: "uni- 是一，form 是形態；one form 就是相同、一致。"
      },
      teacherNote: "先從制服的共同外觀切入，再延伸到 uniform quality 的『一致』。"
    }),
    word({
      id: "word-35",
      order: 35,
      word: "express",
      partOfSpeech: "v.",
      meaningZh: "表達",
      meaningEn: "to press an inner idea outward",
      coreIdea: "把內在想法壓送出去",
      story: "ex- 是向外，press 是壓、推。想法原本在心裡，經過語言或表情把它壓送到外面，別人才能接收到，這就是 express。",
      morphemes: [
        { role: "字首 prefix", form: "ex-", meaning: "out 向外、出去" },
        { role: "字根 root", form: "press", meaning: "press 壓、推" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/35-express.webp", label: "核心圖｜express" },
      extensionImages: [
        { src: "assets/images/extensions/35-press.webp", label: "字族圖｜press" }
      ],
      familyWords: ["express", "pressure", "impress", "impression", "impressive", "depress", "repress", "suppress"],
      quiz: {
        prompt: "express 中 ex- 如何改變 press 的方向？",
        options: ["把內容向外壓送", "把內容向內收藏", "把內容預先寫好"],
        answer: "把內容向外壓送",
        explanation: "ex- 表示 out；press 表示壓、推，所以是把內在內容送出去。"
      },
      teacherNote: "讓學生先用表情表達情緒，再拆解 ex + press；比較 impress、depress、suppress。"
    }),
    word({
      id: "word-36", order: 36, word: "available", partOfSpeech: "adj.",
      meaningZh: "可取得的；可使用的", meaningEn: "able to be used or obtained",
      coreIdea: "有足夠價值可以發揮作用的",
      story: "a- (at/to)，vail (價值、強)，-able (可...的)。有足夠價值可以發揮作用的，就是 available（可取得的、可使用的）。",
      morphemes: [
        { role: "字首 prefix", form: "a-", meaning: "to 朝向、去" },
        { role: "字根 root", form: "vail / val", meaning: "worth, strong 價值、強" },
        { role: "字尾 suffix", form: "-able", meaning: "able to 可...的" }
      ],
      coreImage: { src: "assets/images/core/36-available.webp", label: "核心圖｜available" },
      extensionImages: [{ src: "assets/images/extensions/36-val.webp", label: "字族圖｜val / vail" }],
      familyWords: ["available", "avail", "value", "valuable", "evaluate"],
      quiz: { prompt: "available 中的 vail 核心畫面是什麼？", options: ["價值、強", "打破、破裂", "看見、觀察"], answer: "價值、強", explanation: "vail 代表價值、強，有價值發揮效用的就是可使用的。" },
      teacherNote: "可以舉例 seats are available 來輔助記憶。"
    }),
    word({
      id: "word-37", order: 37, word: "sympathy", partOfSpeech: "n.",
      meaningZh: "同情；同感", meaningEn: "feelings of pity and sorrow for someone else's misfortune",
      coreIdea: "感受到相同的痛苦或情感",
      story: "sym- (共同)，path (感情、痛苦)，-y (名詞)。能夠和別人感受到共同的感情與痛苦，這就是 sympathy (同情、同感)。",
      morphemes: [
        { role: "字首 prefix", form: "sym- / syn-", meaning: "together 共同、一起" },
        { role: "字根 root", form: "path", meaning: "feel, suffering 感情、痛苦" },
        { role: "字尾 suffix", form: "-y", meaning: "名詞字尾" }
      ],
      coreImage: { src: "assets/images/core/37-sympathy.webp", label: "核心圖｜sympathy" },
      extensionImages: [{ src: "assets/images/extensions/37-pathy.webp", label: "字族圖｜path / pathy" }],
      familyWords: ["sympathy", "sympathetic", "empathy", "pathetic", "apathy"],
      quiz: { prompt: "sympathy 中的 path 代表什麼意思？", options: ["感情、痛苦", "看見、觀察", "折疊"], answer: "感情、痛苦", explanation: "path 表示感情或痛苦，sym- 表示共同，結合起來就是同情。" },
      teacherNote: "比較 sympathy 與 empathy，一個是同情，一個是同理心。"
    }),
    word({
      id: "word-38", order: 38, word: "survive", partOfSpeech: "v.",
      meaningZh: "生存；倖存", meaningEn: "continue to live or exist",
      coreIdea: "超越危難繼續活下來",
      story: "sur- (超越、在上方)，vive (生活、活)。在經歷災難或困難後，還能超越困境繼續存活下來，這就是 survive (生存、倖存)。",
      morphemes: [
        { role: "字首 prefix", form: "sur-", meaning: "over, beyond 超越、在上方" },
        { role: "字根 root", form: "viv / vive", meaning: "live 生活、活" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/38-survive.webp", label: "核心圖｜survive" },
      extensionImages: [{ src: "assets/images/extensions/38-viv-vit.webp", label: "字族圖｜viv / vit" }],
      familyWords: ["survive", "survival", "survivor", "revive", "vivid"],
      quiz: { prompt: "survive 中的 sur- 代表什麼方向？", options: ["超越、在上方", "向下、遠離", "之間"], answer: "超越、在上方", explanation: "sur- 表示超越，超越了危險所以活下來。" },
      teacherNote: "用災難倖存者的例子解釋 sur- 的超越概念。"
    }),
    word({
      id: "word-39", order: 39, word: "design", partOfSpeech: "v. / n.",
      meaningZh: "設計", meaningEn: "plan or drawing produced to show the look and function",
      coreIdea: "畫下標記把想法具體呈現",
      story: "de- (向下、標出)，sign (記號、標記)。把腦中的想法向下畫出一個記號或草圖，這就是 design (設計)。",
      morphemes: [
        { role: "字首 prefix", form: "de-", meaning: "down, out 向下、標出" },
        { role: "字根 root", form: "sign", meaning: "mark 記號、標記" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/39-design.webp", label: "核心圖｜design" },
      extensionImages: [{ src: "assets/images/extensions/39-sign.webp", label: "字族圖｜sign" }],
      familyWords: ["design", "designer", "sign", "signal", "signature", "assign"],
      quiz: { prompt: "design 的字根 sign 代表什麼？", options: ["記號、標記", "看見", "拿取"], answer: "記號、標記", explanation: "sign 是記號，設計就是標記出藍圖。" },
      teacherNote: "展示設計草圖 (drawing a mark) 來加深對 sign 的印象。"
    }),
    word({
      id: "word-40", order: 40, word: "interact", partOfSpeech: "v.",
      meaningZh: "互動", meaningEn: "act in such a way as to have an effect on another",
      coreIdea: "在兩者之間互相採取行動",
      story: "inter- (在...之間)，act (行動、做)。你來我往，在兩個人或事物之間互相做出行動，這就是 interact (互動)。",
      morphemes: [
        { role: "字首 prefix", form: "inter-", meaning: "between 在...之間" },
        { role: "字根 root", form: "act", meaning: "do, act 行動、做" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/40-interact.webp", label: "核心圖｜interact" },
      extensionImages: [{ src: "assets/images/extensions/40-act.webp", label: "字族圖｜act" }],
      familyWords: ["interact", "interaction", "interactive", "act", "action", "active", "actor"],
      quiz: { prompt: "interact 中的 inter- 代表什麼？", options: ["在...之間", "向外", "再次"], answer: "在...之間", explanation: "inter- 兩者之間，互相影響就是互動。" },
      teacherNote: "用課堂互動為例，老師提問學生回答就是 interact。"
    }),
    word({
      id: "word-41", order: 41, word: "encourage", partOfSpeech: "v.",
      meaningZh: "鼓勵", meaningEn: "give support, confidence, or hope to (someone)",
      coreIdea: "使人內心充滿勇氣",
      story: "en- (使、進入)，courage (勇氣、心)。把勇氣注入到別人的心裡，使他變得勇敢，這就是 encourage (鼓勵)。",
      morphemes: [
        { role: "字首 prefix", form: "en-", meaning: "make 使、進入" },
        { role: "字根 root", form: "courage / cour", meaning: "heart 勇氣、心" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/41-encourage.webp", label: "核心圖｜encourage" },
      extensionImages: [{ src: "assets/images/extensions/41-cour.webp", label: "字族圖｜cour" }],
      familyWords: ["encourage", "encouragement", "courage", "courageous", "discourage"],
      quiz: { prompt: "encourage 中的 en- 有什麼功能？", options: ["使...有", "離開", "在下方"], answer: "使...有", explanation: "en- 是使動詞，使人擁有 courage 就是鼓勵。" },
      teacherNote: "介紹 cour (心) 詞根，與 core (核心) 也是同源。"
    }),
    word({
      id: "word-42", order: 42, word: "effective", partOfSpeech: "adj.",
      meaningZh: "有效的", meaningEn: "successful in producing a desired or intended result",
      coreIdea: "能做出成果展現出來的",
      story: "ef- (向外，來自 ex-)，fect (做)，-ive (形容詞字尾)。能夠做出成效並向外展現出來，就是 effective (有效的)。",
      morphemes: [
        { role: "字首 prefix", form: "ef- / ex-", meaning: "out 向外" },
        { role: "字根 root", form: "fect / fac", meaning: "make, do 做" },
        { role: "字尾 suffix", form: "-ive", meaning: "形容詞字尾" }
      ],
      coreImage: { src: "assets/images/core/42-effective.webp", label: "核心圖｜effective" },
      extensionImages: [
        { src: "assets/images/core/42-effective-2.webp", label: "核心圖補充｜effective" },
        { src: "assets/images/extensions/42-effect.webp", label: "字族圖｜fac / fect" }
      ],
      familyWords: ["effective", "effect", "affect", "perfect", "factory", "manufacture"],
      quiz: { prompt: "effective 中的 fect 代表什麼動作？", options: ["做、製造", "看", "移動"], answer: "做、製造", explanation: "fect 是做，能『做出』結果的就是『有效』。" },
      teacherNote: "帶出 effect (效果) 與 affect (影響) 的差異。"
    }),
    word({
      id: "word-43", order: 43, word: "appeal", partOfSpeech: "v. / n.",
      meaningZh: "吸引；呼籲", meaningEn: "make a serious or urgent request, typically to the public",
      coreIdea: "驅動大眾的情感或注意力朝向自己",
      story: "ap- (朝向)，peal (驅使、推)。把人們的注意力或情感推向某個事物，這就是 appeal (吸引)。",
      morphemes: [
        { role: "字首 prefix", form: "ap- / ad-", meaning: "to 朝向" },
        { role: "字根 root", form: "peal / puls", meaning: "drive, push 驅使、推" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/43-appeal.webp", label: "核心圖｜appeal" },
      extensionImages: [{ src: "assets/images/extensions/43-pel.webp", label: "字族圖｜pel / puls" }],
      familyWords: ["appeal", "appealing", "pulse", "compel", "expel", "repel"],
      quiz: { prompt: "appeal 的 peal 代表什麼核心動作？", options: ["驅使、推", "拿取", "折疊"], answer: "驅使、推", explanation: "peal/puls 表示推動，驅動人心的就是吸引。" },
      teacherNote: "可以搭配 appealing design (吸引人的設計) 來講解。"
    }),
    word({
      id: "word-44", order: 44, word: "social", partOfSpeech: "adj.",
      meaningZh: "社會的；社交的", meaningEn: "relating to society or its organization",
      coreIdea: "和群體同伴相關的",
      story: "soc (同伴、夥伴)，-ial (形容詞字尾)。和同伴群體有關係的活動或結構，就是 social (社會的、社交的)。",
      morphemes: [
        { role: "字首 prefix", form: "—", meaning: "本字無明顯字首" },
        { role: "字根 root", form: "soc", meaning: "companion, ally 同伴、夥伴" },
        { role: "字尾 suffix", form: "-ial", meaning: "形容詞字尾" }
      ],
      coreImage: { src: "assets/images/core/44-social.webp", label: "核心圖｜social" },
      extensionImages: [{ src: "assets/images/extensions/44-al.webp", label: "字族圖｜soc / -al" }],
      familyWords: ["social", "society", "sociable", "associate", "association"],
      quiz: { prompt: "social 中的 soc 代表什麼？", options: ["同伴、夥伴", "強壯", "痛苦"], answer: "同伴、夥伴", explanation: "soc 夥伴，延伸出社會的、社交的。" },
      teacherNote: "由 social media (社交媒體) 切入最容易引起共鳴。"
    }),
    word({
      id: "word-45", order: 45, word: "correct", partOfSpeech: "adj. / v.",
      meaningZh: "正確的；改正", meaningEn: "free from error; in accordance with fact or truth",
      coreIdea: "完全拉直、不彎曲",
      story: "cor- (完全地)，rect (直、正直)。把彎曲錯誤的東西完全拉直，就是 correct (改正)，拉直後的狀態就是 correct (正確的)。",
      morphemes: [
        { role: "字首 prefix", form: "cor- / con-", meaning: "completely 完全地" },
        { role: "字根 root", form: "rect", meaning: "straight 直、正直" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/45-correct.webp", label: "核心圖｜correct" },
      extensionImages: [{ src: "assets/images/extensions/45-rectreg.webp", label: "字族圖｜rect / reg" }],
      familyWords: ["correct", "correction", "incorrect", "direct", "direction", "erect"],
      quiz: { prompt: "correct 的 rect 代表什麼含義？", options: ["直、正直", "圓形", "破裂"], answer: "直、正直", explanation: "rect 是直的，不彎曲就是正確的。" },
      teacherNote: "解釋直 (straight) 和正確 (right) 的跨語言隱喻。"
    }),
    word({
      id: "word-46", order: 46, word: "interrupt", partOfSpeech: "v.",
      meaningZh: "打斷；中斷", meaningEn: "stop the continuous progress of (an activity or process)",
      coreIdea: "在中間破裂斷開",
      story: "inter- (在...之間)，rupt (打破、破裂)。別人在講話或做事時，從中間硬生生把它打破，這就是 interrupt (打斷)。",
      morphemes: [
        { role: "字首 prefix", form: "inter-", meaning: "between 在...之間" },
        { role: "字根 root", form: "rupt", meaning: "break 打破、破裂" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/46-interrupt.webp", label: "核心圖｜interrupt" },
      extensionImages: [{ src: "assets/images/extensions/46-rupt.webp", label: "字族圖｜rupt" }],
      familyWords: ["interrupt", "interruption", "bankrupt", "corrupt", "erupt"],
      quiz: { prompt: "interrupt 的 rupt 代表什麼動作？", options: ["打破、破裂", "看", "拿取"], answer: "打破、破裂", explanation: "rupt 表示破裂，從中破開就是打斷。" },
      teacherNote: "可以演示『打斷』別人講話的動作。"
    }),
    word({
      id: "word-47", order: 47, word: "renovation", partOfSpeech: "n.",
      meaningZh: "翻新；整修", meaningEn: "the action of renewing a building or structure",
      coreIdea: "讓建築物重新變得跟新的一樣",
      story: "re- (重新、再次)，nov (新)，-ation (名詞)。把老舊的房子重新變得跟新的一樣，這就是 renovation (翻新、整修)。",
      morphemes: [
        { role: "字首 prefix", form: "re-", meaning: "again 重新、再次" },
        { role: "字根 root", form: "nov", meaning: "new 新" },
        { role: "字尾 suffix", form: "-ation", meaning: "名詞字尾" }
      ],
      coreImage: { src: "assets/images/core/47-renovation.webp", label: "核心圖｜renovation" },
      extensionImages: [
        { src: "assets/images/extensions/47-re1.webp", label: "字族圖 1｜nov / re" },
        { src: "assets/images/extensions/47-re2.webp", label: "字族圖 2｜nov / re" }
      ],
      familyWords: ["renovation", "renovate", "novel", "novelty", "novice", "innovate"],
      quiz: { prompt: "renovation 中的 nov 代表什麼意思？", options: ["新", "舊", "大"], answer: "新", explanation: "nov 是 new 新，re-nov 就是重新變新。" },
      teacherNote: "比較 novel (新奇的、小說) 和 novice (新手)。"
    }),
    word({
      id: "word-48", order: 48, word: "progress", partOfSpeech: "n. / v.",
      meaningZh: "進步；進展", meaningEn: "forward or onward movement toward a destination",
      coreIdea: "腳步一直向前走",
      story: "pro- (向前)，gress (腳步、走)。腳步持續向前邁進，沒有停滯，這就是 progress (進步、進展)。",
      morphemes: [
        { role: "字首 prefix", form: "pro-", meaning: "forward 向前" },
        { role: "字根 root", form: "gress / grad", meaning: "step, walk 腳步、走" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/48-progress.webp", label: "核心圖｜progress" },
      extensionImages: [{ src: "assets/images/extensions/48-gressgrade.webp", label: "字族圖｜gress / grad" }],
      familyWords: ["progress", "progressive", "congress", "aggressive", "grade", "gradual", "graduate"],
      quiz: { prompt: "progress 中的 gress 代表什麼動作？", options: ["腳步、走", "看", "推"], answer: "腳步、走", explanation: "gress 走，pro- 向前，往前走就是進步。" },
      teacherNote: "帶入 in progress (進行中) 的常見片語。"
    }),
    word({
      id: "word-49", order: 49, word: "creature", partOfSpeech: "n.",
      meaningZh: "生物；創造物", meaningEn: "an animal, as distinct from a human being",
      coreIdea: "大自然或神所創造出來的事物",
      story: "creat (創造)，-ure (名詞)。世界上所有被創造出來的有生命物體，統稱為 creature (生物、創造物)。",
      morphemes: [
        { role: "字首 prefix", form: "—", meaning: "本字無明顯字首" },
        { role: "字根 root", form: "creat / cre", meaning: "make, grow 創造、生長" },
        { role: "字尾 suffix", form: "-ure", meaning: "事物、名詞" }
      ],
      coreImage: { src: "assets/images/core/49-creature.webp", label: "核心圖｜creature" },
      extensionImages: [
        { src: "assets/images/extensions/49-ure1.webp", label: "字族圖 1｜cre / creat" },
        { src: "assets/images/extensions/49-ure2.webp", label: "字族圖 2｜cre / creat" }
      ],
      familyWords: ["creature", "create", "creation", "creative", "creator", "increase", "decrease"],
      quiz: { prompt: "creature 核心含義源自哪一個動詞？", options: ["創造 (create)", "打破 (break)", "走 (walk)"], answer: "創造 (create)", explanation: "creat 創造，加上 -ure 表示被創造的事物。" },
      teacherNote: "講解 increase / decrease 中的 cre 也有生長變大的意思。"
    }),
    word({
      id: "word-50", order: 50, word: "involve", partOfSpeech: "v.",
      meaningZh: "涉及；使捲入", meaningEn: "include (something) as a necessary part or result",
      coreIdea: "把人或事物捲進去",
      story: "in- (進入)，volve (捲、轉、滾)。就像漩渦一樣，把某個人或某件事捲入其中，這就是 involve (涉及、捲入)。",
      morphemes: [
        { role: "字首 prefix", form: "in-", meaning: "in, into 進入、在內" },
        { role: "字根 root", form: "volve / volu", meaning: "roll, turn 捲、滾、轉" },
        { role: "字尾 suffix", form: "—", meaning: "本字無明顯字尾" }
      ],
      coreImage: { src: "assets/images/core/50-involve.webp", label: "核心圖｜involve" },
      extensionImages: [
        { src: "assets/images/extensions/50-involve3.webp", label: "字族圖 1｜volv / volu" },
        { src: "assets/images/extensions/50-solve.webp", label: "字族圖 2｜solve" }
      ],
      familyWords: ["involve", "involved", "involvement", "revolve", "revolution", "evolve", "evolution", "volume"],
      quiz: { prompt: "involve 中的 volve 畫面像什麼？", options: ["捲、滾", "打破", "站立"], answer: "捲、滾", explanation: "volve 就是 roll (捲)，in-volve 就是捲入。" },
      teacherNote: "用漩渦捲進去的畫面來幫助學生記憶 involve。"
    }),
    word({
      id: "word-51",
      order: 51,
      word: "dissolve",
      partOfSpeech: "v.",
      meaningZh: "溶解；解散",
      meaningEn: "to become or cause to become incorporated into a liquid; to close down or disperse",
      coreIdea: "原本聚在一起，鬆開後分散！",
      story: "把結合解開，讓它分散，就是 dissolve！dis-（分開）＋ solv（鬆開）→ 鬆開分散 → 溶解、解散。",
      exampleEn: "Sugar dissolves in water.",
      exampleZh: "糖會溶解在水中。",
      collocations: [
        "dissolve sugar 溶解糖",
        "dissolve in water 溶於水",
        "dissolve a committee 解散委員會"
      ],
      tip: "🔗 #50 → #51 銜接：#50 involve（往內捲入）↔ #51 dissolve（鬆開分散），形成「捲入 vs. 鬆開」對照記憶。另：absolute（解開限制 → 不受限制）。",
      morphemes: [
        { role: "字首 prefix", form: "dis-", meaning: "apart 分開" },
        { role: "字根 root", form: "solv", meaning: "loosen 鬆開" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/51-dissolve.webp",
        label: "核心圖｜dissolve",
        words: ["dissolve", "solve", "solution", "resolve", "resolution", "dissolution", "absolute"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/51-solv-solut.webp",
          label: "字族詳解｜SOLV / SOLUT（鬆開・解開）",
          words: ["solve", "solution", "resolve", "resolution", "dissolve", "dissolution", "absolute"]
        }
      ],
      familyWords: ["dissolve", "solve", "solution", "resolve", "resolution", "dissolution", "absolute"]
    }),
    word({
      id: "word-52",
      order: 52,
      word: "accident",
      partOfSpeech: "n.",
      meaningZh: "意外；事故",
      meaningEn: "an unfortunate incident that happens unexpectedly and unintentionally",
      coreIdea: "事情突然落到眼前 → 意外發生！",
      story: "事情意外「落到」眼前，就是 accident！ac-（朝向）＋ cid（落下）＋ -ent → 突然發生的事 → 意外、事故。",
      exampleEn: "The cup fell by accident.",
      exampleZh: "杯子不小心掉了下來。",
      collocations: [
        "by accident 偶然；不小心",
        "a traffic accident 交通事故",
        "prevent accidents 預防事故"
      ],
      tip: "⚠️ 易混淆字源提醒：cid / cas / cad＝落下、發生；另一字源 cid / cis＝cut（切），如 decide（決定）、precise（精確）、concise（簡潔）。也請與 #60 sid（坐）區分。",
      morphemes: [
        { role: "字首 prefix", form: "ac-", meaning: "toward 朝向" },
        { role: "字根 root", form: "cid", meaning: "fall 落下" },
        { role: "字尾 suffix", form: "-ent", meaning: "名詞字尾" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/52-accident.webp",
        label: "核心圖｜accident",
        words: ["accident", "accidental", "incident", "occasion", "occasional", "casual", "case"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/52-cid-cas-cad.webp",
          label: "字族詳解｜CID / CAS / CAD（落下・發生）",
          words: ["accidental", "incident", "occasion", "occasional", "casual", "case"]
        }
      ],
      familyWords: ["accident", "accidental", "incident", "occasion", "occasional", "casual", "case"]
    }),
    word({
      id: "word-53",
      order: 53,
      word: "conclude",
      partOfSpeech: "v.",
      meaningZh: "結束；下結論",
      meaningEn: "to bring or come to an end; to arrive at a judgment or opinion by reasoning",
      coreIdea: "把證據收攏，把討論收尾！",
      story: "把證據與討論「合起來收尾」，就是 conclude！con-（完全）＋ clud（關閉）→ 合起收尾 → 結束、下結論。",
      exampleEn: "We conclude that the design is safe.",
      exampleZh: "我們得出結論：這項設計是安全的。",
      collocations: [
        "conclude a meeting 結束會議",
        "conclude that... 得出……結論",
        "in conclusion 總而言之"
      ],
      tip: "💡 同源對照：include（關在裡面＝包含）↔ exclude（關在外面＝排除）；close 關閉、closet 壁櫥。",
      morphemes: [
        { role: "字首 prefix", form: "con-", meaning: "completely 完全" },
        { role: "字根 root", form: "clud", meaning: "shut 關閉" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/53-conclude.webp",
        label: "核心圖｜conclude",
        words: ["conclude", "include", "exclude", "exclusive", "conclusion", "disclose", "enclose", "close", "closet"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/53-clud-clus-clos.webp",
          label: "字族詳解｜CLUD / CLUS / CLOS（關閉・隔離）",
          words: ["include", "exclude", "exclusive", "conclusion", "disclose", "enclose", "close", "closet", "conclude"]
        }
      ],
      familyWords: ["conclude", "include", "exclude", "exclusive", "conclusion", "disclose", "enclose", "close", "closet"]
    }),
    word({
      id: "word-54",
      order: 54,
      word: "define",
      partOfSpeech: "v.",
      meaningZh: "定義；界定",
      meaningEn: "to state or describe exactly the nature, scope, or meaning of",
      coreIdea: "畫清楚界線，意思就明確！",
      story: "把意思的「界線」說清楚，就是 define！de-（完全）＋ fin（結束、界限）→ 把界線說清楚 → 定義、界定。",
      exampleEn: "Please define the word clearly.",
      exampleZh: "請清楚定義這個字。",
      collocations: [
        "define a word 定義單字",
        "define the limits 界定範圍",
        "clearly defined 明確界定的"
      ],
      tip: "💡 字源連結：finance（結清債務 → 財務）、confine（關在界線內 → 限制）↔ infinite（無界限 → 無限的）。",
      morphemes: [
        { role: "字首 prefix", form: "de-", meaning: "completely 完全" },
        { role: "字根 root", form: "fin", meaning: "end / limit 結束、界限" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/54-define.webp",
        label: "核心圖｜define",
        words: ["define", "definition", "definite", "definitely", "final", "finally", "finish", "confine", "infinite", "finance", "financial"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/54-fin.webp",
          label: "字族詳解｜FIN（結束・界限）",
          words: ["definition", "definite", "final", "confine", "infinite", "finance", "finish", "finally", "definitely"]
        }
      ],
      familyWords: ["define", "definition", "definite", "definitely", "final", "finally", "finish", "confine", "infinite", "finance", "financial"]
    }),
    word({
      id: "word-55",
      order: 55,
      word: "reflect",
      partOfSpeech: "v.",
      meaningZh: "反射；反映；反思",
      meaningEn: "to throw back heat, light, or sound; to show or think deeply about",
      coreIdea: "光線折回來，思緒也回頭看！",
      story: "光線折回是反射；思緒回看是反思。re-（往回）＋ flect（彎曲）→ 折回來 → 反射、反映、反思。",
      exampleEn: "The mirror reflects light.",
      exampleZh: "鏡子會反射光線。",
      collocations: [
        "reflect light 反射光線",
        "reflect reality 反映現實",
        "reflect on learning 反思學習"
      ],
      tip: "💡 一字三用記憶：光線折回 → 反射｜映出狀態 → 反映｜思緒回看 → 反思。",
      morphemes: [
        { role: "字首 prefix", form: "re-", meaning: "back 往回" },
        { role: "字根 root", form: "flect", meaning: "bend 彎曲" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/55-reflect.webp",
        label: "核心圖｜reflect",
        words: ["reflect", "reflection", "flexible", "flexibility", "inflexible"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/55-flex-flect.webp",
          label: "字族詳解｜FLEX / FLECT（彎曲・轉向）",
          words: ["reflection", "flexible", "flexibility", "inflexible", "reflect"]
        }
      ],
      familyWords: ["reflect", "reflection", "flexible", "flexibility", "inflexible"]
    }),
    word({
      id: "word-56",
      order: 56,
      word: "require",
      partOfSpeech: "v.",
      meaningZh: "需要；要求",
      meaningEn: "to need for a particular purpose; to demand or specify as necessary",
      coreIdea: "尋求所需，提出必要條件！",
      story: "向對方索求「需要的條件」，就是 require！re-（一再）＋ quir（詢問、尋求）→ 索求所需 → 需要、要求。",
      exampleEn: "This job requires experience.",
      exampleZh: "這份工作需要經驗。",
      collocations: [
        "require assistance 需要協助",
        "require experience 要求經驗",
        "be required to... 被要求……"
      ],
      tip: "💡 用法提醒：require 表示需要、要求，不一定指反覆詢問；若指「開口詢問」，請用 inquire（詢問）與 inquiry（詢價／調查）。",
      morphemes: [
        { role: "字首 prefix", form: "re-", meaning: "repeatedly 一再" },
        { role: "字根 root", form: "quir", meaning: "ask / seek 詢問、尋求" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/56-require.webp",
        label: "核心圖｜require",
        words: ["require", "requirement", "request", "inquire", "inquiry", "acquire", "questionnaire", "question"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/56-quir-quest.webp",
          label: "字族詳解｜QUIR / QUEST（詢問・尋求）",
          words: ["requirement", "request", "inquire", "inquiry", "acquire", "questionnaire", "question", "require"]
        }
      ],
      familyWords: ["require", "requirement", "request", "inquire", "inquiry", "acquire", "questionnaire", "question"]
    }),
    word({
      id: "word-57",
      order: 57,
      word: "independent",
      partOfSpeech: "adj.",
      meaningZh: "獨立的",
      meaningEn: "free from outside control; not depending on another's authority or support",
      coreIdea: "不再掛靠他人，靠自己完成！",
      story: "不再「掛靠」他人，自己站穩，就是 independent！in-（不）＋ de-（向下）＋ pend（懸掛）＋ -ent → 不再依附 → 獨立的。",
      exampleEn: "She can work independently.",
      exampleZh: "她能獨立完成工作。",
      collocations: [
        "be independent of... 不依賴……",
        "independent learning 自主學習",
        "financially independent 經濟獨立的"
      ],
      tip: "💡 字根延伸畫面：pend / pens 從「懸掛（depend）」延伸到「掛在天平秤重 → 支付、花費（spend / expense / compensate）」。",
      morphemes: [
        { role: "字首 prefix", form: "in-", meaning: "not 不" },
        { role: "字首 prefix", form: "de-", meaning: "down 向下" },
        { role: "字根 root", form: "pend", meaning: "hang 懸掛" },
        { role: "字尾 suffix", form: "-ent", meaning: "形容詞字尾" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/57-independent.webp",
        label: "核心圖｜independent",
        words: ["independent", "independently", "depend", "dependent", "independence", "spend", "expense", "expensive", "suspend", "compensate"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/57-pend-pens.webp",
          label: "字族詳解｜PEND / PENS（懸掛・秤重・花費）",
          words: ["depend", "independence", "spend", "expense", "compensate", "suspend", "independent", "dependent", "expensive"]
        }
      ],
      familyWords: ["independent", "independently", "depend", "dependent", "independence", "spend", "expense", "expensive", "suspend", "compensate"]
    }),
    word({
      id: "word-58",
      order: 58,
      word: "sensitive",
      partOfSpeech: "adj.",
      meaningZh: "敏感的；敏銳的",
      meaningEn: "quick to detect or respond to slight changes, signals, or influences",
      coreIdea: "細微變化，也能立刻感受到！",
      story: "細微刺激就有感，就是 sensitive！sens（感覺）＋ -itive（形容詞字尾）→ 容易感受到 → 敏感的、敏銳的。",
      exampleEn: "The sensor is sensitive to light.",
      exampleZh: "這個感測器對光線很敏感。",
      collocations: [
        "sensitive to light 對光敏感",
        "sensitive skin 敏感肌膚",
        "sensitive to criticism 對批評敏感"
      ],
      tip: "⚠️ 易混淆字提醒：sensitive（敏感的）≠ sensible（明智的）；另有 common sense（常識）、nonsense（胡說）。",
      morphemes: [
        { role: "字根 root", form: "sens", meaning: "feel 感覺" },
        { role: "字尾 suffix", form: "-itive", meaning: "adjective 形容詞字尾" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/58-sensitive.webp",
        label: "核心圖｜sensitive",
        words: ["sensitive", "sense", "sensible", "sensation", "consent", "resent", "sentence", "nonsense"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/58-sens-sent.webp",
          label: "字族詳解｜SENS / SENT（感覺・心意）",
          words: ["sense", "sensible", "sensation", "consent", "resent", "sentence", "sensitive", "nonsense"]
        }
      ],
      familyWords: ["sensitive", "sense", "sensible", "sensation", "consent", "resent", "sentence", "nonsense"]
    }),
    word({
      id: "word-59",
      order: 59,
      word: "current",
      partOfSpeech: "adj. / n.",
      meaningZh: "目前的；水流、電流",
      meaningEn: "belonging to the present time; a body of water or electricity moving in a definite direction",
      coreIdea: "水在流，電在流，時間也在流！",
      story: "正在流動的當下 → current（目前的）。cur（跑、流動）＋ -ent（現在分詞形式）→ 正在流動 → 目前的；水流、電流。",
      exampleEn: "An electric current flows through the wire.",
      exampleZh: "電流流經電線。",
      collocations: [
        "the current situation 目前狀況",
        "an ocean current 洋流",
        "an electric current 電流"
      ],
      tip: "⚠️ 易混淆字根提醒：cur / curs（跑、流動）≠ circum-（周圍）≠ cycl（圈、循環，不同字根）。",
      morphemes: [
        { role: "字根 root", form: "cur", meaning: "run 跑、流動" },
        { role: "字尾 suffix", form: "-ent", meaning: "現在分詞形式" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/59-current.webp",
        label: "核心圖｜current",
        words: ["current", "currently", "currency", "occur", "occurrence", "course", "curriculum", "excursion"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/59-cur-curs.webp",
          label: "字族詳解｜CUR / CURS（跑・流動・發生）",
          words: ["currently", "currency", "occur", "occurrence", "course", "curriculum", "excursion", "current"]
        }
      ],
      familyWords: ["current", "currently", "currency", "occur", "occurrence", "course", "curriculum", "excursion"]
    }),
    word({
      id: "word-60",
      order: 60,
      word: "president",
      partOfSpeech: "n.",
      meaningZh: "總統；會長；大學校長",
      meaningEn: "the elected head of a state, institution, organization, or meeting",
      coreIdea: "坐在前方，主持大家的事！",
      story: "坐在前面，主持大局，就是 president！pre-（在前）＋ sid（坐）＋ -ent（人）→ 坐在前方主持的人 → 總統、會長、大學校長。",
      exampleEn: "The president presides over the meeting.",
      exampleZh: "會長主持這場會議。",
      collocations: [
        "student council president 學生會長",
        "a university president 大學校長",
        "preside over a meeting 主持會議"
      ],
      tip: "⚠️ 易混淆對照：president（坐鎮前方＝會長／校長）↔ resident（長久坐住＝居民）；且 sid（坐）≠ #52 cid（落下）≠ cess（走）。同源延伸：settle（定居；解決）。",
      morphemes: [
        { role: "字首 prefix", form: "pre-", meaning: "before / in front 在前" },
        { role: "字根 root", form: "sid", meaning: "sit 坐" },
        { role: "字尾 suffix", form: "-ent", meaning: "person 人" }
      ],
      detailCollapsedByDefault: true,
      coreImage: {
        src: "assets/images/core/60-president.webp",
        label: "核心圖｜president",
        words: ["president", "presidential", "presidency", "preside", "reside", "resident", "residence", "residential", "session", "possess", "possession", "assess", "assessment", "settle"]
      },
      extensionImages: [
        {
          src: "assets/images/extensions/60-sid-sed-sess.webp",
          label: "字族詳解｜SID / SED / SESS（坐・停留）",
          words: ["reside", "resident", "preside", "session", "possess", "assess", "residence", "presidency", "assessment"]
        }
      ],
      familyWords: ["president", "presidential", "presidency", "preside", "reside", "resident", "residence", "residential", "session", "possess", "possession", "assess", "assessment", "settle"]
    })
  ];

  window.MVCOS_DECK_META = {
    title: "MVCOS 31–60 核心單字｜字根字族學生自學版",
    storageKey: "mvcos-31-60-student-progress-v1",
    totalTargetWords: 30,
    overview51_60: "assets/images/overview/51-60-overview.webp",
    segments: [
      { id: "seg-31-40", label: "31–40", title: "31–40 核心字", range: [31, 40], startWordId: "word-31", reviewId: "review-31-40" },
      { id: "seg-41-50", label: "41–50", title: "41–50 核心字", range: [41, 50], startWordId: "word-41", reviewId: "review-41-50" },
      { id: "seg-51-60", label: "51–60", title: "51–60 新單元（dissolve – president）", range: [51, 60], startWordId: "overview-51-60", reviewId: "review-51-60" }
    ],
    planned51_60: [
      { order: 51, word: "dissolve", ready: true },
      { order: 52, word: "accident", ready: true },
      { order: 53, word: "conclude", ready: true },
      { order: 54, word: "define", ready: true },
      { order: 55, word: "reflect", ready: true },
      { order: 56, word: "require", ready: true },
      { order: 57, word: "independent", ready: true },
      { order: 58, word: "sensitive", ready: true },
      { order: 59, word: "current", ready: true },
      { order: 60, word: "president", ready: true }
    ]
  };
})();
