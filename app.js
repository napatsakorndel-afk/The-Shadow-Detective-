/**
 * The Shadow Detective - Main Application & Game Loop
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. DATA DEFINITIONS (PSYCHOLOGICAL QUESTIONS & SHADOW TYPES)
    // -------------------------------------------------------------------------

    const SHADOW_TYPES = {
        1: {
            name: "The Perfectionist's Shadow",
            nameTh: "เงาของผู้ยึดติดความสมบูรณ์แบบ",
            fearRoot: "กลัวความล้มเหลว สูญเสียตัวตน และการไม่ดีพอ (Ego-death)",
            behavior: "กดดันตัวเองอย่างหนัก วิจารณ์ตัวเองอย่างรุนแรง หรือผัดวันประกันพรุ่งเพราะกลัวผลงานออกมาไม่สมบูรณ์แบบ",
            embrace: "เงามืดนี้เกิดจากความตั้งใจดีและความประสงค์ที่จะเห็นชีวิตคุณงดงามที่สุด มันพยายามปกป้องคุณจากการถูกปฏิเสธ",
            healing: "อนุญาตให้ตัวเองทำผิดพลาดได้ 'เสร็จสมบูรณ์ ดีกว่าสมบูรณ์แบบ' ความล้มเหลวไม่ใช่ตราบาป แต่คือบทเรียนเพื่อก้าวต่อไป",
            manifesto: "ฉันมีคุณค่าในตัวเองเสมอ แม้ในวันที่ฉันทำผิดพลาดหรือไม่ได้เป็นที่หนึ่งก็ตาม",
            color: "#e6c587"
        },
        2: {
            name: "The Abandoned Child's Shadow",
            nameTh: "เงาของเด็กน้อยผู้ถูกทอดทิ้ง",
            fearRoot: "กลัวการไม่เป็นที่รัก กลัวการถูกทอดทิ้ง และความโดดเดี่ยว (Separation)",
            behavior: "มีพฤติกรรมเอาอกเอาใจคนอื่น (People-pleasing) ยอมละทิ้งตัวตนเพื่อรักษาความสัมพันธ์ หรือทนอยู่กับสิ่งที่เป็นพิษ",
            embrace: "เงามืดนี้สะท้อนจิตวิญญาณที่อ่อนโยนและต้องการความรัก มันแค่พยายามปกป้องคุณจากความเหงาและความโดดเดี่ยว",
            healing: "หันกลับมารักและเป็นพื้นที่ปลอดภัยให้ตัวเอง การหัดปฏิเสธเพื่อปกป้องใจตนเองไม่ได้ทำให้คุณเป็นคนไม่น่ารัก",
            manifesto: "ฉันคู่ควรกับความรักโดยไม่ต้องพยายามเปลี่ยนตัวเอง และฉันจะยืนเคียงข้างตัวเองเสมอ",
            color: "#fda085"
        },
        3: {
            name: "The Prisoner's Shadow",
            nameTh: "เงาของผู้ถูกจองจำในความไม่แน่นอน",
            fearRoot: "กลัวการสูญเสียการควบคุม กลัวความเปลี่ยนแปลงและสถานการณ์ที่คาดไม่ได้ (Loss of Autonomy)",
            behavior: "คิดมากและวิตกกังวลสูง (Overthinker) พยายามวางแผนทุกอย่างให้เป๊ะ และบางครั้งก็เผลอควบคุมคนรอบข้างจนอึดอัด",
            embrace: "เงามืดนี้คือสัญชาตญาณเอาตัวรอดที่พยายามจัดระเบียบระวังภัยรอบตัว เพื่อไม่ให้คุณต้องเจอกับความเจ็บปวดกะทันหัน", // Fixed typo: กระทันหัน -> กะทันหัน
            healing: "ฝึกปล่อยวางความคาดหวัง แยกแยะสิ่งที่ควบคุมได้กับควบคุมไม่ได้ แล้วอนุญาตให้สิ่งต่างๆ ดำเนินไปตามธรรมชาติ",
            manifesto: "ฉันอนุญาตให้ชีวิตมีความไม่แน่นอน และเชื่อมั่นว่าฉันมีพลังพอที่จะรับมือกับทุกการเปลี่ยนแปลง",
            color: "#85c5fd"
        },
        4: {
            name: "The Invaded Soul's Shadow",
            nameTh: "เงาของวิญญาณที่หวงแหนอาณาเขต",
            fearRoot: "กลัวการถูกรุกล้ำพื้นที่ส่วนตัว ถูกจำกัดอิสระ หรือถูกฉกฉวยผลประโยชน์ (Boundary Invasion)",
            behavior: "สร้างกำแพงหัวใจไว้สูงมาก พึ่งพาแต่ตัวเอง ปฏิเสธความช่วยเหลือ และผลักไสผู้อื่นออกไปเมื่อเริ่มรู้สึกสนิทชิดใกล้เกินไป",
            embrace: "เงามืดนี้ทำหน้าที่คุ้มกันความอ่อนไหวในอดีตของคุณ ช่วยให้คุณกลายเป็นคนที่พึ่งพาตัวเองได้อย่างแข็งแกร่งและเป็นอิสระ",
            healing: "ค่อยๆ เปลี่ยนกำแพงทึบให้เป็นประตูที่มีตาแมว เปิดใจรับคนที่น่าเชื่อถือ การขอความช่วยเหลือคือความกล้าหาญที่ยิ่งใหญ่",
            manifesto: "พื้นที่ของฉันปลอดภัยเพียงพอที่จะเปิดรับความรัก และการพึ่งพาผู้อื่นบ้างไม่ใช่เรื่องผิด",
            color: "#b085fd"
        },
        5: {
            name: "The Fading Ghost's Shadow",
            nameTh: "เงาของวิญญาณที่กลัวการเลือนหาย",
            fearRoot: "กลัวความไร้ความหมาย กลัวการถูกลืม และการจากไปโดยไม่ได้ทิ้งร่องรอยใดๆ (Existential Dread)",
            behavior: "มีความทะเยอทะยานอย่างบ้าคลั่ง ทำงานหนักเกินตัวจนล้มเหลวหมดไฟ (Burnout) หรือตกอยู่ในสภาวะสิ้นหวัง (Nihilism)",
            embrace: "เงามืดนี้สะท้อนจิตวิญญาณที่กระหายการสร้างคุณค่าที่ยิ่งใหญ่ให้แก่โลกใบนี้ มันรักความหมายและการมีอยู่ของคุณอย่างแท้จริง",
            healing: "ความหมายของชีวิตไม่ได้ขึ้นกับความยิ่งใหญ่ภายนอกเสมอไป แต่เกิดขึ้นจากการดื่มด่ำกับความสุขเล็กๆ ในปัจจุบันขณะ",
            manifesto: "การมีอยู่ของฉันบนโลกใบนี้มีความหมายในตัวมันเอง โดยไม่จำเป็นต้องพิสูจน์ด้วยความยิ่งใหญ่ใดๆ",
            color: "#85fda5"
        }
    };

    const QUESTIONS = [
        {
            stage: "จุดเริ่มต้นของคดี (The Trigger)",
            narrative: "คุณยืนอยู่หน้าประตูทางเข้าคฤหาสน์แห่งความทรงจำ สายฝนโปรยปรายลงมาในความมืดอันเยือกเย็น ในมือของคุณมีแฟ้มคดีเก่าเล่มหนึ่งที่คุณต้องเลือกมาเป็นจุดเริ่มต้นของการสืบสวนจิตใจครั้งนี้...",
            question: "คุณตัดสินใจหยิบแฟ้มคดีที่มีชื่อจารึกว่าอะไรขึ้นมาปัดฝุ่นเปิดอ่าน? (เลือกข้อที่ทำให้คุณรู้สึกอึดอัดใจที่สุด)",
            choices: [
                { type: 1, text: "“คดีฟันเฟืองที่ไร้ค่า” (สะท้อนความกลัวล้มเหลว ทำตัวไร้ประโยชน์ ไม่เก่งพอในสายตาใคร)" },
                { type: 2, text: "“คดีเก้าอี้ว่างหลังม่านฝน” (สะท้อนความกลัวการถูกทอดทิ้ง ถูกลืม ไม่มีใครสนใจและรักจริง)" },
                { type: 3, text: "“คดีห้องหุ่นเชิดไร้สาย” (สะท้อนความกลัวสูญเสียการควบคุม ชีวิตปั่นป่วนวุ่นวาย คาดเดาไม่ได้)" },
                { type: 4, text: "“คดีหน้าต่างที่ปิดตาย” (สะท้อนความกลัวถูกรุกล้ำความเป็นส่วนตัว ถูกเอาเปรียบ ขาดอิสระในพื้นที่ตัวเอง)" },
                { type: 5, text: "“คดีหมึกซึมที่เลือนหาย” (สะท้อนความกลัวชีวิตว่างเปล่า ไร้ทิศทาง ดับสูญไปโดยไม่มีใครจดจำคุณค่า)" }
            ]
        },
        {
            stage: "สำรวจที่เกิดเหตุ (The Crime Scene)",
            narrative: "คุณผลักบานประตูคฤหาสน์เข้าไป ภายในโถงกว้างมีกลิ่นอับและความหนาวสะท้านสาดซัด แสงไฟฉายกระบอกเล็กในมือสั่นไหวและสาดกระทบกับจุดเกิดเหตุที่ทำให้คุณรู้สึกอึดอัดรบกวนใจมากที่สุด...",
            question: "จุดเกิดเหตุใดในห้องโถงนี้ที่คุณเห็นแล้วรู้สึกไม่สบายใจหรือกลัวที่สุด?",
            choices: [
                { type: 1, text: "ตู้โชว์ใบประกาศเกียรติคุณที่ร่วงหล่นพังเสียหาย (กลัวความล้มเหลว ทั้งที่พยายามแทบตาย)" },
                { type: 2, text: "โต๊ะอาหารหรูหราที่มีจานจัดเตรียมไว้เพียบ แต่เก้าอี้ทุกตัวกลับว่างเปล่า (กลัวถูกทิ้ง โดดเดี่ยว ไร้คนข้างกาย)" },
                { type: 3, text: "นาฬิกาลูกตุ้มยักษ์ที่เข็มนาฬิกาหมุนมั่วซั่วไปมาอย่างควบคุมทิศทางไม่ได้ (กลัวควบคุมชีวิตไม่ได้ เกิดความโกลาหล)" },
                { type: 4, text: "เตียงนอนเหล็กที่ถูกโซ่ตรวนล่ามไว้อย่างหนาแน่นขยับไม่ได้ (กลัวเสียอิสรภาพ ถูกจำกัดตีกรอบพื้นที่ส่วนตัว)" },
                { type: 5, text: "กระจกเงาบานใหญ่สะท้อนตัวคุณ แต่ภาพสะท้อนนั้นค่อยๆ เลือนหายไปในความมืด (กลัวตัวตนสูญสลาย ไร้ความหมาย)" }
            ]
        },
        {
            stage: "ร่องรอยที่ทิ้งไว้ (The Evidence)",
            narrative: "ย่างเท้าลึกเข้าไปยังส่วนลึกของจุดเกิดเหตุ คุณก้มลงมองที่พื้น มีหลักฐานชิ้นสำคัญซึ่งเป็นตัวแทนเชิงสัญลักษณ์ของ “สิ่งที่คุณทำสูญหายไปในอดีต” วางสะท้อนแสงอยู่...",
            question: "หลักฐานชิ้นใดที่คุณเก็บขึ้นมาตรวจพิสูจน์แล้วรู้สึกเจ็บปวดลึกๆ ในใจที่สุด?",
            choices: [
                { type: 1, text: "กระดาษคำตอบที่มีรอยปากกาสีแดงเขียนว่า 'ล้มเหลว' (สูญเสียความรู้สึกเก่งและคุณค่าในตัวเอง)" },
                { type: 2, text: "กล่องดนตรีชำรุดที่มีตุ๊กตาคู่รักหักพังหลุดออกจากกัน (สูญเสียความสัมพันธ์และการเป็นที่รักยอมรับ)" },
                { type: 3, text: "แผนที่เดินทางที่เส้นทางขีดมั่วจนสับสนกระดาษเปื่อยขาด (สูญเสียการควบคุมทิศทางชีวิตตามแผน)" },
                { type: 4, text: "กุญแจขึ้นสนิมที่ไม่สามารถใช้ไขประตูห้องนอนของตัวเองได้ (สูญเสียการปกป้องความเป็นส่วนตัว)" },
                { type: 5, text: "นาฬิกาทรายที่ทรายด้านในแปรสภาพเป็นเถ้าถ่านและหยุดไหลแล้ว (สูญเสียเวลาและโอกาสทำชีวิตให้มีความหมาย)" }
            ]
        },
        {
            stage: "พยานปากเอก (The Inner Child)",
            narrative: "ทันใดนั้น จากเงามืดใต้บันไดมีเสียงสะอื้นแผ่วเบาดังขึ้น เมื่อคุณเบนไฟฉายไปพบว่าพยานปากสำคัญคือ “เด็กน้อยที่เป็นตัวคุณในวัยเด็ก” นั่งคุดคู้อยู่ เด็กคนนั้นเงยหน้าจ้องคุณพร้อมเอ่ยคำพูดบาดลึกในใจออกมา...",
            question: "ประโยคสะท้อนความรู้สึกข้อใดของเด็กน้อยที่ฟังแล้วทำร้ายความรู้สึกคุณที่สุด?",
            choices: [
                { type: 1, text: "“ถ้าหนูไม่เก่งที่สุดและไม่ดีพอ... พ่อแม่และคนรอบข้างจะยังยอมรับหนูไหม?”" },
                { type: 2, text: "“อย่าทิ้งหนูไว้คนเดียวนะ... หนูสัญญาว่าจะเชื่อฟังและยอมทำตามทุกอย่างเลย”" },
                { type: 3, text: "“ทำไมหนูควบคุมอะไรไม่ได้เลย... หนูหวาดกลัวความไม่แน่นอนจัง”" },
                { type: 4, text: "“ออกไปนะ! อย่าเข้ามาใกล้หนู... หนูไม่อยากให้ใครข้ามเส้นเข้ามาทำร้ายอีกแล้ว”" },
                { type: 5, text: "“ถ้าหนูหายตัวไปจากโลกนี้... จะมีใครสังเกตเห็น คิดถึง และเห็นค่าหนูบ้างไหม?”" }
            ]
        },
        {
            stage: "การไล่ล่า (The Chase)",
            narrative: "เงาดำวูบหนึ่งพุ่งหนีจากพยานน้อยตรงขึ้นสู่หอคอยบันไดเวียน คุณควบฝีเท้าไล่ล่าตามไปในความมืดกระทั่งจนมุมที่ระเบียงหอคอยสูง แสงจันทร์สาดกระหน่ำเผยให้เห็นรูปร่างลักษณะที่แท้จริงของเงามืดตัวนั้น...",
            question: "ลักษณะของเงามืด (ตัวแทนความกลัวในจิตใจ) แบบใดที่ทำให้คุณสั่นกลัวที่สุด?",
            choices: [
                { type: 1, text: "รูปปั้นหินแกะสลักอย่างสวยงามสมบูรณ์แบบ ทว่ากลับมีรอยร้าวลึกลามปวดร้าวทั่วร่าง" },
                { type: 2, text: "ร่างโปร่งแสงเย็นเยือกที่พยายามยื่นมือมาไขว่คว้าขอความรักเพื่อคลายหนาว" },
                { type: 3, text: "พายุหมุนลูกย่อมๆ ที่ปั่นกระดาษข้อมูล ตารางงาน และแผนงานพัดกระจัดกระจายสับสน" },
                { type: 4, text: "ร่างมนุษย์ที่พันหนามแหลมคมรอบตัวหนาแน่น พร้อมทิ่มแทงทุกคนที่ขยับเข้าใกล้" },
                { type: 5, text: "ควันจางๆ ไร้รูปทรงที่พร้อมละลายหายไปกับสายลมอย่างไร้ร่องรอยคุณค่าใดๆ" }
            ]
        },
        {
            stage: "การเผชิญหน้า (The Confrontation)",
            narrative: "เงามืดไร้ทางหนี มันจ้องมองคุณด้วยดวงตาสะท้อนความจริงอันแสนเหนื่อยล้า มันไม่ได้ทำร้ายคุณ แต่มันตัดสินใจอธิบาย “กลไกและเหตุผลที่มันต้องคอยทำแบบนี้” มาตลอดชีวิตของคุณ...",
            question: "เหตุผลที่ตัวเงามืดใช้ปกป้องใจคุณ ข้อใดที่คุณรู้สึกอินและตรงกับใจคุณที่สุด?",
            choices: [
                { type: 1, text: "“ฉันต้องกดดันจับผิดเธอทุกเรื่อง เพื่อปกป้องเธอจากการทำงานพลาดและตกเป็นไอ้ขี้แพ้”" },
                { type: 2, text: "“ฉันยอมทิ้งความต้องการตัวเองและยอมทำเพื่อคนอื่น เพื่อป้องกันไม่ให้ถูกทิ้งให้อยู่ลำพัง”" },
                { type: 3, text: "“ฉันต้องกังวลและควบคุมชีวิตทุกสิ่งรอบข้าง เพื่อให้มั่นใจว่าจะไม่มีอะไรปั่นป่วนคาดไม่ถึง”" },
                { type: 4, text: "“ฉันต้องปิดกั้นและปฏิเสธทุกคนที่เข้ามาใกล้ เพื่อเซฟจิตใจเปราะบางจากการรุกล้ำเอาเปรียบ”" },
                { type: 5, text: "“ฉันต้องผลักดันเธอทำงานและหาความสำเร็จบ้าคลั่ง เพื่อพิสูจน์ว่าชีวิตเธอมีความหมายไม่เลือนหายเปล่าประโยชน์”" }
            ]
        },
        {
            stage: "ปิดแฟ้มคดี (The Resolution)",
            narrative: "คุณยืนรับฟังและเข้าใจแล้วว่า เงามืดนี้ไม่ใช่ศัตรูร้าย หากแต่เป็นชิ้นส่วนจิตใต้สำนึกที่แตกสลายของคุณซึ่งพยายามปกป้องคุณด้วยวิธีที่เจ็บปวด คุณตัดสินใจมอบของขวัญเชิงสัญลักษณ์เพื่อสวมกอดและปลดปล่อยมัน...",
            question: "ของขวัญปลดปล่อยข้อใดที่คุณเลือกมอบให้มัน เพื่อเปลี่ยนความกลัวเป็นพลังโอบกอดตัวเอง?",
            choices: [
                { type: 1, text: "ผืนผ้าใบเปื้อนรอยสีเลอะเทอะ — สื่อสารถึงเงามืดว่า “ความไม่สมบูรณ์แบบก็งดงามได้”" },
                { type: 2, text: "ตะเกียงส่องสว่างนำทางไม่มีวันดับ — สื่อสารถึงเงามืดว่า “เธอจะปลอดภัยและไม่มีวันอยู่คนเดียว”" },
                { type: 3, text: "ขนนกนุ่มปลิวลอยตามลม — สื่อสารถึงเงามืดว่า “ยอมปล่อยวางแผนงานและลื่นไหลตามธรรมชาติบ้าง”" },
                { type: 4, text: "กุญแจทองสำหรับไขหน้าต่างกว้าง — สื่อสารถึงเงามืดว่า “เปิดใจรักผู้อื่นโดยยังมีพื้นที่ปลอดภัยของตัวเอง”" },
                { type: 5, text: "สมุดบันทึกเล่มหนาหน้ากระดาษว่างเปล่า — สื่อสารถึงเงามืดว่า “แค่เธอมีชีวิตอยู่ก็มีค่าและมีความหมายแล้ว”" }
            ]
        }
    ];

    // -------------------------------------------------------------------------
    // 2. STATE VARIABLES
    // -------------------------------------------------------------------------

    let detectiveName = "";
    let currentQuestionIndex = 0;
    let chosenTypes = []; 
    let spotlightX = window.innerWidth / 2;
    let spotlightY = window.innerHeight / 2;
    let activeTypewriterIntervals = []; // Store active typewriter interval IDs to clear them cleanly

    function clearAllTypewriters() {
        activeTypewriterIntervals.forEach(interval => clearInterval(interval));
        activeTypewriterIntervals = [];
    }

    // -------------------------------------------------------------------------
    // 3. DOM ELEMENTS
    // -------------------------------------------------------------------------

    const elIntroScreen = document.getElementById('intro-screen');
    const elInvestigationScreen = document.getElementById('investigation-screen');
    const elResultScreen = document.getElementById('result-screen');
    
    const elDossier = document.getElementById('dossier');
    const elDetectiveNameInput = document.getElementById('detective-name');
    const elStartBtn = document.getElementById('start-investigation-btn');
    
    const elSoundBtn = document.getElementById('sound-btn');
    const elSoundOnIcon = document.getElementById('sound-on-icon');
    const elSoundOffIcon = document.getElementById('sound-off-icon');
    const elRestartBtn = document.getElementById('restart-btn');
    
    const elCaseStageTitle = document.getElementById('case-stage-title');
    const elProgressIndicator = document.getElementById('progress-indicator');
    const elRoomNumberTag = document.getElementById('room-number-tag');
    const elRoomDescText = document.getElementById('room-description-text');
    const elRoomQuestionText = document.getElementById('room-question-text');
    const elChoicesContainer = document.getElementById('choices-container');

    const elResultShadowTitle = document.getElementById('result-shadow-title');
    const elResultDetectiveAlias = document.getElementById('result-detective-alias');
    const elResultFearRoot = document.getElementById('result-fear-root');
    const elResultShadowBehavior = document.getElementById('result-shadow-behavior');
    const elResultEmbraceShadow = document.getElementById('result-embrace-shadow');
    const elResultHealingLight = document.getElementById('result-healing-light');
    const elResultManifestoQuote = document.getElementById('result-manifesto-quote');
    
    const elDownloadBtn = document.getElementById('download-btn');
    const elRetryBtn = document.getElementById('retry-btn');
    const elFlashlightOverlay = document.getElementById('flashlight-overlay');
    const canvas = document.getElementById('manifesto-canvas');
    const ctx = canvas.getContext('2d');

    // Initialize Spotlight in Center
    updateSpotlightCoords(spotlightX, spotlightY);

    // -------------------------------------------------------------------------
    // 4. SPOTLIGHT CORDS UPDATE & DUST PARTICLES ENGINE
    // -------------------------------------------------------------------------

    function updateSpotlightCoords(x, y) {
        spotlightX = x;
        spotlightY = y;
        document.documentElement.style.setProperty('--spotlight-x', `${x}px`);
        document.documentElement.style.setProperty('--spotlight-y', `${y}px`);
    }

    window.addEventListener('mousemove', (e) => {
        if (elFlashlightOverlay.classList.contains('resolution')) return;
        updateSpotlightCoords(e.clientX, e.clientY);
    });

    window.addEventListener('touchmove', (e) => {
        if (elFlashlightOverlay.classList.contains('resolution')) return;
        if (e.touches && e.touches[0]) {
            updateSpotlightCoords(e.touches[0].clientX, e.touches[0].clientY);
        }
    });

    const dustCanvas = document.getElementById('dust-canvas');
    const dustCtx = dustCanvas.getContext('2d');
    let particles = [];
    const maxParticles = 65;

    function resizeDustCanvas() {
        dustCanvas.width = window.innerWidth;
        dustCanvas.height = window.innerHeight;
    }
    resizeDustCanvas();
    window.addEventListener('resize', resizeDustCanvas);

    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * dustCanvas.height;
        }

        reset() {
            this.x = Math.random() * dustCanvas.width;
            this.y = 0 - 20; 
            this.size = Math.random() * 2.2 + 0.6;
            this.vx = Math.random() * 0.4 - 0.2;
            this.vy = Math.random() * 0.4 + 0.15; 
            this.baseAlpha = Math.random() * 0.4 + 0.1;
            this.alpha = this.baseAlpha;
            this.wobble = Math.random() * Math.PI * 2;
            this.wobbleSpeed = Math.random() * 0.02 + 0.005;
        }

        update() {
            this.x += this.vx + Math.sin(this.wobble) * 0.15;
            this.y += this.vy;
            this.wobble += this.wobbleSpeed;

            const dx = this.x - spotlightX;
            const dy = this.y - spotlightY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            const spotlightRadius = 180;
            
            if (elFlashlightOverlay.classList.contains('resolution')) {
                this.alpha = this.baseAlpha * 1.5;
            } else if (dist < spotlightRadius) {
                const beamFactor = (1 - dist / spotlightRadius); 
                this.alpha = this.baseAlpha + beamFactor * 0.6;
            } else {
                this.alpha = this.baseAlpha * 0.15;
            }

            if (this.y > dustCanvas.height || this.x < 0 || this.x > dustCanvas.width) {
                this.reset();
            }
        }

        draw() {
            dustCtx.beginPath();
            dustCtx.fillStyle = `rgba(238, 203, 131, ${this.alpha})`;
            dustCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            dustCtx.fill();
        }
    }

    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // -------------------------------------------------------------------------
    // 5. AUDIO & NAVIGATION FLOW CONTROL
    // -------------------------------------------------------------------------

    elDossier.addEventListener('click', (e) => {
        if (!elDossier.classList.contains('opened')) {
            elDossier.classList.add('opened');
            window.ShadowSound.playClick();
        }
    });

    elStartBtn.addEventListener('click', (e) => {
        e.stopPropagation(); 

        const nameVal = elDetectiveNameInput.value.trim();
        if (!nameVal) {
            alert("กรุณาระบุชื่อเรียกนักสืบเพื่อบันทึกประวัติคดีก่อนครับ");
            return;
        }

        detectiveName = nameVal;
        window.ShadowSound.playFootstep();
        
        elIntroScreen.classList.remove('active');
        elInvestigationScreen.classList.add('active');
        elRestartBtn.style.display = 'flex'; 

        window.ShadowSound.startMansionAmbient();
        
        currentQuestionIndex = 0;
        chosenTypes = [];
        loadQuestion(currentQuestionIndex);
    });

    elSoundBtn.addEventListener('click', () => {
        const isMuted = window.ShadowSound.toggleMute();
        if (isMuted) {
            elSoundOnIcon.style.display = 'none';
            elSoundOffIcon.style.display = 'block';
        } else {
            elSoundOnIcon.style.display = 'block';
            elSoundOffIcon.style.display = 'none';
        }
    });

    elRestartBtn.addEventListener('click', () => {
        const confirmRestart = confirm("คุณต้องการละทิ้งการสืบคดีนี้และเริ่มต้นใหม่ตั้งแต่ต้นใช่หรือไม่?");
        if (confirmRestart) {
            resetInvestigation();
        }
    });

    elRetryBtn.addEventListener('click', () => {
        resetInvestigation();
    });

    function resetInvestigation() {
        clearAllTypewriters(); // Clear any running typing interval
        window.ShadowSound.stopAllAmbient();
        window.ShadowSound.playClick();

        currentQuestionIndex = 0;
        chosenTypes = [];
        detectiveName = "";
        elDetectiveNameInput.value = "";
        
        elFlashlightOverlay.classList.remove('resolution');
        document.documentElement.style.setProperty('--spotlight-radius', '170px');
        updateSpotlightCoords(window.innerWidth / 2, window.innerHeight / 2);

        elResultScreen.classList.remove('active');
        elInvestigationScreen.classList.remove('active');
        elDossier.classList.remove('opened');
        elIntroScreen.classList.add('active');
        
        elRestartBtn.style.display = 'none';
    }

    // -------------------------------------------------------------------------
    // 6. QUESTION RENDERER & INTERACTIVE CHOICES
    // -------------------------------------------------------------------------

    function loadQuestion(index) {
        clearAllTypewriters(); // Stop previous typing before writing new elements
        const qData = QUESTIONS[index];
        
        elCaseStageTitle.innerText = qData.stage;
        elProgressIndicator.innerText = `หลักฐานชิ้นที่ ${index + 1} / 7`;
        elRoomNumberTag.innerText = `คฤหาสน์แห่งความทรงจำ: ${qData.stage} (ข้อที่ ${index + 1})`;
        
        elRoomDescText.innerHTML = "";
        elRoomQuestionText.innerHTML = "";
        elChoicesContainer.innerHTML = "";

        typeText(elRoomDescText, qData.narrative, () => {
            typeText(elRoomQuestionText, qData.question, () => {
                const shuffledChoices = [...qData.choices].sort(() => Math.random() - 0.5);
                const alphabet = ['A', 'B', 'C', 'D', 'E'];
                
                shuffledChoices.forEach((choice, idx) => {
                    const btn = document.createElement('button');
                    btn.className = 'choice-option';
                    btn.innerHTML = `
                        <span class="choice-letter">${alphabet[idx]}</span>
                        <span class="choice-text">${choice.text}</span>
                    `;
                    
                    btn.addEventListener('click', () => {
                        handleChoiceSelected(choice.type);
                    });
                    
                    elChoicesContainer.appendChild(btn);
                });
            });
        });
    }

    function typeText(targetElement, text, callback) {
        targetElement.textContent = ""; 
        let index = 0;
        const nonLeading = ['ิ', 'ี', 'ึ', 'ื', 'ั', '็', '่', '้', '๊', '๋', '์', 'ุ', 'ู', 'ำ', 'ะ', 'า', 'ๆ'];
        
        const interval = setInterval(() => {
            if (index < text.length) {
                let chunk = text[index];
                index++;
                
                while (index < text.length && nonLeading.includes(text[index])) {
                    chunk += text[index];
                    index++;
                }
                
                targetElement.textContent += chunk;
            } else {
                clearInterval(interval);
                const idx = activeTypewriterIntervals.indexOf(interval);
                if (idx !== -1) {
                    activeTypewriterIntervals.splice(idx, 1);
                }
                if (callback) callback();
            }
        }, 12); 
        activeTypewriterIntervals.push(interval);
    }

    function handleChoiceSelected(type) {
        chosenTypes.push(type);
        
        if (currentQuestionIndex < 6) {
            window.ShadowSound.playFootstep();
            currentQuestionIndex++;
            
            elInvestigationScreen.style.opacity = '0.3';
            setTimeout(() => {
                loadQuestion(currentQuestionIndex);
                elInvestigationScreen.style.opacity = '1';
                document.querySelector('.screen-container').scrollTop = 0;
            }, 250);
        } else {
            showFinalResults();
        }
    }

    // -------------------------------------------------------------------------
    // 7. SCORING & TIE-BREAKER LOGIC
    // -------------------------------------------------------------------------

    function calculateDominantType() {
        const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        chosenTypes.forEach(t => counts[t]++);

        let maxCount = 0;
        let tiedTypes = [];
        
        for (let type in counts) {
            if (counts[type] > maxCount) {
                maxCount = counts[type];
                tiedTypes = [parseInt(type)];
            } else if (counts[type] === maxCount) {
                tiedTypes.push(parseInt(type));
            }
        }

        if (tiedTypes.length === 1) {
            return tiedTypes[0];
        }

        const q7Choice = chosenTypes[6];
        if (tiedTypes.includes(q7Choice)) return q7Choice;

        const q4Choice = chosenTypes[3];
        if (tiedTypes.includes(q4Choice)) return q4Choice;

        const q1Choice = chosenTypes[0];
        if (tiedTypes.includes(q1Choice)) return q1Choice;

        return tiedTypes[0];
    }

    // -------------------------------------------------------------------------
    // 8. RESULT PRESENTATION & CANVAS DESIGN RENDERING
    // -------------------------------------------------------------------------

    function showFinalResults() {
        const dominantType = calculateDominantType();
        const typeData = SHADOW_TYPES[dominantType];

        window.ShadowSound.stopAllAmbient();
        window.ShadowSound.startResolutionAmbient();

        elFlashlightOverlay.classList.add('resolution');
        document.documentElement.style.setProperty('--spotlight-radius', '100%');

        elResultShadowTitle.innerText = typeData.name;
        elResultDetectiveAlias.innerText = detectiveName;
        elResultFearRoot.innerText = typeData.fearRoot;
        elResultShadowBehavior.innerText = typeData.behavior;
        elResultEmbraceShadow.innerText = typeData.embrace;
        elResultHealingLight.innerText = typeData.healing;
        elResultManifestoQuote.innerText = `"${typeData.manifesto}"`;

        elInvestigationScreen.classList.remove('active');
        elResultScreen.classList.add('active');

        document.querySelector('.screen-container').scrollTop = 0;

        // Clean modern font rendering
        drawManifestoCard(dominantType);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                drawManifestoCard(dominantType);
            });
        }
        setTimeout(() => drawManifestoCard(dominantType), 300); // Fail-safe
    }

    function drawManifestoCard(typeId) {
        const typeData = SHADOW_TYPES[typeId];
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#060812');
        grad.addColorStop(0.5, '#0e1222');
        grad.addColorStop(1, '#161c30');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(223, 183, 108, 0.04)';
        ctx.lineWidth = 1;
        for (let i = 40; i < canvas.width; i += 40) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        }
        for (let j = 40; j < canvas.height; j += 40) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(canvas.width, j); ctx.stroke();
        }

        ctx.strokeStyle = '#dfb76c';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

        ctx.strokeStyle = 'rgba(223, 183, 108, 0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(27, 27, canvas.width - 54, canvas.height - 54);

        const bracketLen = 22;
        ctx.strokeStyle = '#dfb76c';
        ctx.lineWidth = 4;
        
        const corners = [
            [20, 20, 1, 1], 
            [canvas.width - 20, 20, -1, 1], 
            [20, canvas.height - 20, 1, -1], 
            [canvas.width - 20, canvas.height - 20, -1, -1] 
        ];

        corners.forEach(([x, y, dx, dy]) => {
            ctx.beginPath();
            ctx.moveTo(x, y + (dy * bracketLen));
            ctx.lineTo(x, y);
            ctx.lineTo(x + (dx * bracketLen), y);
            ctx.stroke();
        });

        ctx.textAlign = 'center';
        ctx.fillStyle = '#dfb76c';
        
        ctx.font = '800 24px "Cinzel", "Playfair Display", Georgia, serif';
        ctx.fillText('THE SHADOW DETECTIVE', canvas.width / 2, 75);

        ctx.fillStyle = '#8893a7';
        ctx.font = '500 13px "Sarabun", Arial, sans-serif';
        ctx.fillText('• แฟ้มบันทึกคดีลับคฤหานส์แห่งความทรงจำ •', canvas.width / 2, 105);

        ctx.strokeStyle = 'rgba(223, 183, 108, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(80, 122);
        ctx.lineTo(canvas.width - 80, 122);
        ctx.stroke();

        ctx.fillStyle = '#f6eacf';
        ctx.font = '500 15px "Sarabun", Arial, sans-serif';
        ctx.fillText(`ผู้ถอดรหัสจิตใต้สำนึก: นักสืบ ${detectiveName}`, canvas.width / 2, 155);

        ctx.fillStyle = 'rgba(223, 183, 108, 0.12)';
        ctx.fillRect(120, 185, canvas.width - 240, 36);
        ctx.strokeStyle = 'rgba(223, 183, 108, 0.35)';
        ctx.strokeRect(120, 185, canvas.width - 240, 36);

        ctx.fillStyle = '#dfb76c';
        ctx.font = 'bold 14px "Sarabun", Arial, sans-serif';
        ctx.fillText('ผลการวิเคราะห์เงามืดในจิตใจ', canvas.width / 2, 207);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px "Cinzel", Georgia, serif';
        ctx.fillText(typeData.name.toUpperCase(), canvas.width / 2, 265);

        ctx.fillStyle = '#dfb76c';
        ctx.font = 'bold 16px "Sarabun", Arial, sans-serif';
        ctx.fillText(`(${typeData.nameTh})`, canvas.width / 2, 300);

        ctx.fillStyle = 'rgba(15, 19, 34, 0.8)';
        ctx.fillRect(50, 345, canvas.width - 100, 240);
        ctx.strokeStyle = 'rgba(223, 183, 108, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(50, 345, canvas.width - 100, 240);

        ctx.fillStyle = '#dfb76c';
        ctx.fillRect(53, 348, 4, 4);
        ctx.fillRect(canvas.width - 57, 348, 4, 4);
        ctx.fillRect(53, 581, 4, 4);
        ctx.fillRect(canvas.width - 57, 581, 4, 4);

        ctx.font = 'bold 11px "Cinzel", Georgia, serif';
        ctx.fillText('PERSONAL MANIFESTO', canvas.width / 2, 378);

        ctx.font = 'italic 72px Georgia, serif';
        ctx.fillStyle = 'rgba(223, 183, 108, 0.12)';
        ctx.fillText('“', 95, 455);

        ctx.fillStyle = '#f3e9c4';
        ctx.font = '500 18px "Sarabun", Arial, sans-serif';
        
        const quoteText = `"${typeData.manifesto}"`;
        wrapText(ctx, quoteText, canvas.width / 2, 450, canvas.width - 160, 36);

        drawGoldFingerprint(ctx, canvas.width / 2 - 120, 680);
        
        ctx.textAlign = 'left';
        ctx.fillStyle = '#8893a7';
        ctx.font = '500 11px "Sarabun", Arial, sans-serif';
        ctx.fillText('สำนักงานสืบสวนคดีจิตวิเคราะห์', canvas.width / 2 + 10, 675);
        ctx.fillText('DEPARTMENT OF INNER ARCHIVES', canvas.width / 2 + 10, 693);
        ctx.fillStyle = 'rgba(223, 183, 108, 0.4)';
        ctx.font = 'bold 11px "Sarabun", Arial, sans-serif';
        ctx.fillText('สถานะ: ปลดปล่อยและโอบกอดแล้ว', canvas.width / 2 + 10, 712);

        ctx.strokeStyle = 'rgba(136, 147, 167, 0.3)';
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2 + 10, 725);
        ctx.lineTo(canvas.width - 70, 725);
        ctx.stroke();

        ctx.fillStyle = '#8893a7';
        ctx.font = '500 10px "Sarabun", Arial, sans-serif';
        ctx.fillText('ตราประทับและลายเซ็นผู้สืบคดี', canvas.width / 2 + 10, 742);

        // --- DEVELOPER WATERMARK AT THE VERY BOTTOM OF THE CARD ---
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(223, 183, 108, 0.25)';
        ctx.font = '500 9px "Sarabun", Arial, sans-serif';
        ctx.fillText('Designed & Developed by Dell Napatsakorn Klinfueang', canvas.width / 2, 775);
    }

    // Refactored clean Thai character-based wrap text to prevent duplicates or blank lines
    function wrapText(context, text, x, y, maxWidth, lineHeight) {
        const chars = text.split('');
        let lines = [];
        let currentLine = '';
        const nonLeading = ['ิ', 'ี', 'ึ', 'ื', 'ั', '็', '่', '้', '๊', '๋', '์', 'ุ', 'ู', 'ำ', 'ะ', 'า', 'ๆ'];

        for (let i = 0; i < chars.length; i++) {
            let char = chars[i];
            let testLine = currentLine + char;
            let metrics = context.measureText(testLine);
            
            if (metrics.width > maxWidth && currentLine !== '') {
                let breakIndex = i;
                while (breakIndex > 0 && nonLeading.includes(chars[breakIndex])) {
                    breakIndex--;
                }
                
                const currentLineStart = i - currentLine.length;
                if (breakIndex <= currentLineStart) {
                    lines.push(currentLine);
                    currentLine = char;
                } else {
                    const lineText = chars.slice(currentLineStart, breakIndex).join('');
                    lines.push(lineText);
                    currentLine = chars.slice(breakIndex, i + 1).join('');
                }
            } else {
                currentLine = testLine;
            }
        }
        if (currentLine !== '') {
            lines.push(currentLine);
        }
        
        let currentY = y;
        for (let line of lines) {
            context.fillText(line.trim(), x, currentY);
            currentY += lineHeight;
        }
    }

    function drawGoldFingerprint(context, cx, cy) {
        context.strokeStyle = 'rgba(223, 183, 108, 0.35)';
        context.lineWidth = 1.8;
        
        for (let i = 0; i < 6; i++) {
            context.beginPath();
            context.ellipse(cx, cy, 18 - (i * 2.5), 26 - (i * 3.5), (10 * Math.PI) / 180, 0, 2 * Math.PI);
            context.stroke();
        }

        context.strokeStyle = 'rgba(223, 183, 108, 0.25)';
        context.lineWidth = 1;
        context.beginPath();
        context.arc(cx, cy, 32, 0, Math.PI * 2);
        context.stroke();
        
        context.fillStyle = 'rgba(223, 183, 108, 0.35)';
        context.font = 'bold 7px "Cinzel", Arial, sans-serif';
        context.textAlign = 'center';
        context.fillText('CONFIDENTIAL', cx, cy - 35);
        context.fillText('ARCHIVE', cx, cy + 39);
    }

    elDownloadBtn.addEventListener('click', () => {
        window.ShadowSound.playClick();
        
        try {
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `Shadow_Detective_${detectiveName}.png`;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (e) {
            console.error("Download failed", e);
            alert("ไม่สามารถดาวน์โหลดรูปภาพได้โดยตรงผ่านระบบอัตโนมัติบนเบราว์เซอร์นี้ กรุณาลองกดยืนยันบันทึกภาพหน้าจอแทนครับ");
        }
    });
});
