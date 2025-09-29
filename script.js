// 全局变量存储信件模板数据
const letterTemplates = {
    L1: {
        content: `我最亲爱的#学生姓名#：
当你读到这封信时，咱们秋季的语文之旅已经走过一半啦～这 7 讲里，我们跟着文字 "环游世界做苹果派"，在 "极境特快" 里感受 "先声夺人写开头" 的魅力，还在 "城市里的小房子" 中品味四季流转之美…… 你看，语文就像一座神奇的桥梁，把课本里的故事和生活里的美好紧紧连在一起，#学生姓名#每次认真分析段落、积极分享想法的模样，老师都记在心里呢～
后半程还有更多惊喜在等着我们：我们会跟着 "青蛙和蟾蜍" 探寻友谊的真谛，用 "创意日记" 把心里的奇思妙想一一记录，还能在 "三星堆与山海经" 的奇遇里，触摸古老神话与文明的温度；甚至会跟着 "神笔马良" 思考 "如何正确帮助他人"，在 "新桃旧符" 里感受华夏祝福的浪漫…… 这些充满趣味与智慧的内容，都在等着和#学生姓名#相遇呀～
#学生姓名#，希望你能一直带着对语文的热爱与好奇，在接下来的学习里继续大胆探索、尽情表达。老师会一直陪着你，一起把这段秋季的学习旅程，变成又一段闪闪发光的回忆～
始终期待你成长的，
#老师姓名#老师`,
        teachers: ['天贻', '一凡', '杨洋']
    },
    L2: {
        content: `我最亲爱的#学生姓名#：
当你读到这封信时，咱们秋季的语文旅程已经走过一半啦～这 7 讲里，我们跟着《吹小号的天鹅》认识了可爱的动物朋友，还化身小作者为钱学森爷爷写小传，学着把爱国情藏进文字里；在 "疯狂玩具城" 畅聊最爱的玩具，又在《夏洛的网》里尝试编人物对话；我们还写留言条 "留一点冬天" 诉真情，跟着古诗 "身临西湖" 感受江南美，甚至在《猫的风工厂》里给故事开头 "设悬念"…… 你看，语文就像一串闪亮的星星，把有趣的知识都串起来啦，#学生姓名#每次专注听课、积极分享的模样，老师都记得清清楚楚～
后半程还有更多好玩的事儿在等你：我们会跟着《爱丽丝漫游奇境记》体会 "七上八下" 的心情，在 "五个孩子和怪物" 的故事里找真理；要 "逃离荒岛三天"，用好多图片去大胆想象创作；跟着《论语》琢磨 "学和思哪个更重要"，还能探秘 "地下王国"，用提问法把阅读变得更有趣；我们会在 "三大奇观" 里感受 "拟人" 的魔法，为《兔子坡》的动物写保护倡议；甚至能 "走进科技馆" 设计未来世界，最后在《克敌制胜的三十六计》里认识厉害的王潍军师…… 这些藏着快乐与知识的内容，都在等着和#学生姓名#相遇呀～
#学生姓名#，希望你能一直带着对语文的好奇和喜欢，在接下来的学习里大胆想、勇敢说。老师会一直陪着你，一起把这段秋季的学习旅程，变成又一段亮晶晶的回忆～
始终期待你成长的，
#老师姓名#老师`,
        teachers: ['梦瑶', '雅楠', '惠涵']
    },
    L3: {
        content: `我最亲爱的#学生姓名#：
当你读到这封信时，咱们秋季的语文旅程已经走过一半啦～这7讲里，我们走进安徒生和王尔德的童话世界，感受故事里的梦幻与温暖；还尝试"重构造法"编童话，当起了小小童话作家；跟着王维、孟浩然的诗，走进盛唐的山水田园……你看，语文就像一扇通往奇妙世界的门，而你每次专注阅读、用心创作的模样，就是打开这扇门的钥匙～
接下来，从第8讲到第16讲，还有更多惊喜在等你：我们会跟着《鲁滨逊漂流记》预测故事发展，用"五感"去观察描绘缤纷世界；在中国神话里探寻"中心句"的秘密，还能在边塞诗里感受不一样的人生；跟着《稻草人》理解文字的深意，用"动静结合"写下身边的美景……这些藏着智慧与想象的内容，都在等着和#学生姓名#相遇呀～
#学生姓名#，希望你能一直带着对语文的好奇，在接下来的学习里勇敢创作、深度思考。老师会陪着你，一起把这段秋季的学习旅程，变成又一段充满收获的回忆～
始终期待你成长的，
#老师姓名#老师`,
        teachers: ['高远', '梦瑶', '张驰', '帅毅']
    },
    L4: {
        content: `我最亲爱的#学生姓名#：
当你读到这封信时，咱们秋季的语文旅程已经走过一半啦～这7讲里，我们在《俗世奇人》里认识了各路奇人，学会用六要素概括文章；还化身"小小观察员"，用"五感"写观察日记；跟着欧阳修的诗，感受山水之乐……你看，语文就像一座桥梁，一边连着历史与经典，一边连着你的思考与表达，#学生姓名#每次积极分析、用心创作的样子，老师都特别为你骄傲～
接下来，从第8讲到第16讲，还有更多精彩在等你：我们会在《昆虫记》里探索"虫性与人性"，和"传奇人物"来一场想象中的一天；跟着《城南旧事》体会成长与告别，用"回合法"写下生活里的趣事；在《世说新语》里认识魏晋名士，还能跟着《哈克贝利》感受心情的变化……这些充满深度与趣味的内容，都在等着和#学生姓名#相遇呀～
#学生姓名#，希望你能一直带着对语文的热情，在接下来的学习里大胆探索、细腻表达。老师会陪着你，一起把这段秋季的学习旅程，变成又一段满载成长的回忆～
始终期待你成长的，
#老师姓名#老师`,
        teachers: ['惠涵', '子童', '赵雯', '海旭', '梦瑶']
    },
    L5: {
        content: `我最亲爱的#学生姓名#：
当你读到这封信时，咱们秋季的语文旅程已经走过一半啦～这7讲里，我们在《林海雪原》里感受革命精神，学会把故事"缩"得精彩；跟着都江堰了解历史，用"时空变幻"想象二十年后的家乡；还在《水浒传》里讨论"何为真英雄"，尝试用书信传递真心话……你看，语文就像一面多棱镜，能折射出历史的厚重、想象的奇妙，还有情感的真挚，#学生姓名#每次深入思考、用心创作的模样，老师都看在眼里～
接下来，从第8讲到第16讲，还有更多宝藏在等你：我们会透过"俄国的镜子"读懂标题的深意，在《骆驼祥子》里分析修辞、品味环境；跟着《聊斋志异》感受"异化"之思，还能为《人类的群星闪耀时》写推荐；用"动静结合"记录自然瞬间，以"爱国"为主题尽情创作……这些藏着思想与情怀的内容，都在等着和#学生姓名#相遇呀～
#学生姓名#，希望你能一直带着对语文的热爱与思考，在接下来的学习里深度探索、畅快表达。老师会陪着你，一起把这段秋季的学习旅程，变成又一段充满光彩的回忆～
始终期待你成长的，
#老师姓名#老师`,
        teachers: ['高远', '海鹏', '东山', '杨洋']
    }
};

// 全局状态变量
let savedImageWidth = 100;
let savedImageHeight = 100;
let savedImagePositionX = 50;
let savedImagePositionY = 50;
let savedImageSize = '100% auto';
let savedImagePosition = 'center';

// 全局变量
let currentStudentIndex = 0;
let studentNames = [];
let isPreviewLocked = false;
let currentTemplate = '1';
let customTemplateUrl = null;
let isImageEditing = false; // 新增：图片编辑模式标志

// DOM元素
const gradeSelect = document.getElementById('gradeSelect');
const teacherSelect = document.getElementById('teacherSelect');
const useCustomTeacher = document.getElementById('useCustomTeacher');
const customTeacherName = document.getElementById('customTeacherName');
const studentNamesInput = document.getElementById('studentNames');
const showFullName = document.getElementById('showFullName');
const fontFamily = document.getElementById('fontFamily');
const fontSize = document.getElementById('fontSize');
const boldText = document.getElementById('boldText');
const fontColor = document.getElementById('fontColor');
const marginTop = document.getElementById('marginTop');
const marginRight = document.getElementById('marginRight');
const marginLeft = document.getElementById('marginLeft');
const marginTopValue = document.getElementById('marginTopValue');
const marginRightValue = document.getElementById('marginRightValue');
const marginLeftValue = document.getElementById('marginLeftValue');
const lineSpacing = document.getElementById('lineSpacing');
const lineSpacingValue = document.getElementById('lineSpacingValue');
const firstLineIndent = document.getElementById('firstLineIndent');
const firstLineIndentValue = document.getElementById('firstLineIndentValue');
const useCustomText = document.getElementById('useCustomText');
const customTextArea = document.getElementById('customTextArea');
const generateBtn = document.getElementById('generateBtn');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const lockBtn = document.getElementById('lockBtn');
const letterPreview = document.getElementById('letterPreview');
const previewStatus = document.getElementById('previewStatus');
const templateRadios = document.querySelectorAll('input[name="template"]');
const customTemplate = document.getElementById('customTemplate');
// 新增：图片调整相关元素
const imageEditBtn = document.getElementById('imageEditBtn');
const preserveAspectRatio = document.getElementById('preserveAspectRatio');
const imageWidth = document.getElementById('imageWidth');
const imageHeight = document.getElementById('imageHeight');
const imageWidthValue = document.getElementById('imageWidthValue');
const imageHeightValue = document.getElementById('imageHeightValue');
const imagePositionX = document.getElementById('imagePositionX');
const imagePositionY = document.getElementById('imagePositionY');
const imagePositionXValue = document.getElementById('imagePositionXValue');
const imagePositionYValue = document.getElementById('imagePositionYValue');

// 初始化函数
function init() {
    // 尝试加载html2canvas库
    loadHtml2canvas();
    
    // 填充字号选项
    for (let i = 12; i <= 72; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i}px`;
        if (i === 16) option.selected = true;
        fontSize.appendChild(option);
    }
    
    // 设置左右边距最大值为200px
    marginLeft.max = 200;
    marginRight.max = 200;
    
    // 初始化老师选择
    updateTeacherSelect();
    
    // 添加事件监听器
gradeSelect.addEventListener('change', updateTeacherSelect);
useCustomTeacher.addEventListener('change', toggleCustomTeacher);
generateBtn.addEventListener('click', generateLetter);
downloadAllBtn.addEventListener('click', downloadAllLetters);
lockBtn.addEventListener('click', togglePreviewLock);
imageEditBtn.addEventListener('click', toggleImageEditMode); // 新增：图片编辑模式切换
useCustomText.addEventListener('change', toggleCustomText);
    
    // 字体和样式设置事件
fontFamily.addEventListener('change', applyTextStyles);
fontSize.addEventListener('change', applyTextStyles);
boldText.addEventListener('change', applyTextStyles);
fontColor.addEventListener('change', applyTextStyles);
    
    // 边距控制事件
marginTop.addEventListener('input', updateMargin);
marginRight.addEventListener('input', updateMargin);
marginLeft.addEventListener('input', updateMargin);
    
    // 行间距和首行缩进事件
lineSpacing.addEventListener('input', updateLineSpacing);
firstLineIndent.addEventListener('input', updateFirstLineIndent);
    
    // 图片大小控制事件
imageWidth.addEventListener('input', updateImageSize);
imageHeight.addEventListener('input', updateImageSize);
    
    // 图片位置控制事件
imagePositionX.addEventListener('input', updateImagePosition);
imagePositionY.addEventListener('input', updateImagePosition);
    
    // 等比例调整控制事件
preserveAspectRatio.addEventListener('change', updateImageSize);
    
    // 模板选择事件
templateRadios.forEach(radio => {
    radio.addEventListener('change', selectTemplate);
});
    
    // 自定义模板上传事件
customTemplate.addEventListener('change', uploadCustomTemplate);
    
    // 初始化预览状态
    previewStatus.textContent = '预览已解锁，可以编辑内容';
    previewStatus.className = 'status-info status-unlocked';
    
    // 初始化显示第一个模板
    selectTemplate();
    
    // 添加实时编辑事件
    letterPreview.addEventListener('input', () => {
        if (!isPreviewLocked && !isImageEditing) {
            // 当用户在预览区域编辑时，保持其他设置的应用
            applyTextStyles();
            updateMargin();
            updateLineSpacing();
            updateFirstLineIndent();
        }
    });
}

// 更新老师选择下拉框
function updateTeacherSelect() {
    const selectedGrade = gradeSelect.value;
    const teachers = letterTemplates[selectedGrade].teachers;
    
    // 清空现有选项
    teacherSelect.innerHTML = '';
    
    // 添加新选项
    teachers.forEach(teacher => {
        const option = document.createElement('option');
        option.value = teacher;
        option.textContent = teacher;
        teacherSelect.appendChild(option);
    });
    
    // 如果启用了自定义老师，保持禁用状态
    if (useCustomTeacher.checked) {
        teacherSelect.disabled = true;
    }
}

// 切换自定义老师输入框
function toggleCustomTeacher() {
    if (useCustomTeacher.checked) {
        customTeacherName.disabled = false;
        teacherSelect.disabled = true;
    } else {
        customTeacherName.disabled = true;
        teacherSelect.disabled = false;
    }
}

// 切换自定义文本
function toggleCustomText() {
    customTextArea.disabled = !useCustomText.checked;
}

// 选择模板
function selectTemplate() {
    const selectedRadio = document.querySelector('input[name="template"]:checked');
    if (selectedRadio) {
        currentTemplate = selectedRadio.value;
        customTemplateUrl = null;
        applyTemplate();
    }
}

// 上传自定义模板
function uploadCustomTemplate(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        try {
            // 取消选中所有预设模板
            templateRadios.forEach(radio => {
                radio.checked = false;
            });
            
            // 创建文件的URL
            if (customTemplateUrl) {
                URL.revokeObjectURL(customTemplateUrl);
            }
            customTemplateUrl = URL.createObjectURL(file);
            currentTemplate = 'custom';
            applyTemplate();
            
            // 如果已有生成的信件，重新应用到当前信件
            if (studentNames.length > 0) {
                updateLetterForCurrentStudent();
            }
        } catch (error) {
            console.error('上传模板失败:', error);
            alert('上传模板失败，请重试。错误信息: ' + error.message);
        }
    } else {
        alert('请选择有效的图片文件');
    }
}

// 应用模板
function applyTemplate() {
    if (customTemplateUrl) {
        letterPreview.style.backgroundImage = `url(${customTemplateUrl})`;
    } else {
        letterPreview.style.backgroundImage = `url(image/${currentTemplate}.png)`;
    }
    // 确保模板图片居中显示，修复偏移问题
    letterPreview.style.backgroundPosition = 'center';
    // 设置背景图片不重复
    letterPreview.style.backgroundRepeat = 'no-repeat';
}

// 生成信件
function generateLetter() {
    // 获取学生姓名列表
    const namesText = studentNamesInput.value.trim();
    if (!namesText) {
        alert('请输入至少一个学生姓名');
        return;
    }
    
    // 处理学生姓名
    studentNames = namesText.split('\n').filter(name => name.trim()).slice(0, 300);
    currentStudentIndex = 0;
    
    // 生成第一封信件
    updateLetterForCurrentStudent();
    
    // 启用下载按钮
downloadAllBtn.disabled = false;
}

// 更新当前学生的信件
function updateLetterForCurrentStudent() {
    if (studentNames.length === 0) return;
    
    // 获取当前学生姓名
    let studentName = studentNames[currentStudentIndex];
    
    // 处理是否显示全称
    if (!showFullName.checked && /^[一-龥]{3,}$/.test(studentName)) {
        studentName = studentName.slice(-2);
    }
    
    // 获取老师姓名
    let teacherName;
    if (useCustomTeacher.checked && customTeacherName.value.trim()) {
        teacherName = customTeacherName.value.trim();
    } else {
        teacherName = teacherSelect.value;
    }
    
    // 获取信件内容
    let letterContent;
    if (useCustomText.checked && customTextArea.value.trim()) {
        letterContent = customTextArea.value.trim();
    } else {
        const selectedGrade = gradeSelect.value;
        letterContent = letterTemplates[selectedGrade].content;
    }
    
    // 替换占位符
    letterContent = letterContent.replace(/#学生姓名#/g, studentName);
    letterContent = letterContent.replace(/#老师姓名#/g, teacherName);
    
    // 应用到预览
    renderLetterContent(letterContent);
    
    // 应用样式
    applyTextStyles();
    updateMargin();
    updateLineSpacing();
    updateFirstLineIndent();
}

// 渲染信件内容
function renderLetterContent(content) {
    // 按换行符分割段落
    const paragraphs = content.split('\n');
    
    // 清空预览区域
    letterPreview.innerHTML = '';
    
    // 添加每个段落
    paragraphs.forEach((paragraph, index) => {
        if (paragraph.trim()) {
            const p = document.createElement('p');
            p.textContent = paragraph.trim();
            
            // 设置特殊格式
            if (index === 0) {
                // 第一行称呼
                p.style.textAlign = 'left';
                p.style.textIndent = '0';
            } else if (index >= paragraphs.length - 2) {
                // 最后两行署名
                p.style.textAlign = 'right';
                p.style.textIndent = '0';
            }
            
            letterPreview.appendChild(p);
        }
    });
}

// 应用文本样式
function applyTextStyles() {
    letterPreview.style.fontFamily = fontFamily.value;
    letterPreview.style.fontSize = `${fontSize.value}px`;
    letterPreview.style.fontWeight = boldText.checked ? 'bold' : 'normal';
    letterPreview.style.color = fontColor.value;
}

// 更新边距
function updateMargin() {
    letterPreview.style.paddingTop = `${marginTop.value}px`;
    letterPreview.style.paddingRight = `${marginRight.value}px`;
    // 移除下边距控制，使用默认下边距
    letterPreview.style.paddingLeft = `${marginLeft.value}px`;
    
    // 更新显示的数值
    marginTopValue.textContent = marginTop.value;
    marginRightValue.textContent = marginRight.value;
    marginLeftValue.textContent = marginLeft.value;
}

// 更新行间距
function updateLineSpacing() {
    letterPreview.style.lineHeight = lineSpacing.value;
    lineSpacingValue.textContent = lineSpacing.value;
}

// 更新首行缩进
function updateFirstLineIndent() {
    const paragraphs = letterPreview.querySelectorAll('p:not(:first-child):not(:nth-last-child(2)):not(:last-child)');
    const indentValue = `${firstLineIndent.value}em`;
    
    paragraphs.forEach(p => {
        p.style.textIndent = indentValue;
    });
    
    firstLineIndentValue.textContent = firstLineIndent.value;
}

// 切换预览锁定状态
function togglePreviewLock() {
    if (isImageEditing) {
        alert('请先退出图片编辑模式');
        return;
    }
    
    isPreviewLocked = !isPreviewLocked;
    
    if (isPreviewLocked) {
        letterPreview.contentEditable = 'false';
        lockBtn.textContent = '解锁预览';
        previewStatus.textContent = '预览已锁定，所有设置将不再生效';
        previewStatus.className = 'status-info status-locked';
        
        // 禁用所有设置控件
        document.querySelectorAll('.setting-group input, .setting-group select, .setting-group textarea').forEach(el => {
            el.disabled = true;
        });
        // 禁用图片编辑按钮
        imageEditBtn.disabled = true;
    } else {
        letterPreview.contentEditable = 'true';
        lockBtn.textContent = '锁定预览';
        previewStatus.textContent = '预览已解锁，可以编辑内容';
        previewStatus.className = 'status-info status-unlocked';
        
        // 启用所有设置控件
        document.querySelectorAll('.setting-group input, .setting-group select, .setting-group textarea').forEach(el => {
            // 保持一些特殊控件的禁用状态
            if (el.id !== 'customTeacherName' || useCustomTeacher.checked) {
                el.disabled = false;
            }
            if (el.id === 'customTeacherName') {
                el.disabled = !useCustomTeacher.checked;
            }
            if (el.id === 'customTextArea') {
                el.disabled = !useCustomText.checked;
            }
        });
        // 启用图片编辑按钮
        imageEditBtn.disabled = false;
        
        // 重新应用样式
        applyTextStyles();
        updateMargin();
        updateLineSpacing();
        updateFirstLineIndent();
    }
}

// 切换图片编辑模式
function toggleImageEditMode() {
    if (isPreviewLocked) {
        alert('请先解锁预览');
        return;
    }
    
    isImageEditing = !isImageEditing;
    
    if (isImageEditing) {
        // 进入图片编辑模式
        imageEditBtn.textContent = '退出图片调整';
        previewStatus.textContent = '图片编辑模式已启用，可以调整图片大小';
        previewStatus.className = 'status-info status-image-edit';
        
        // 禁用文字编辑和其他设置
        letterPreview.contentEditable = 'false';
        
        // 禁用所有文字编辑相关控件
        document.querySelectorAll('.setting-group input, .setting-group select, .setting-group textarea').forEach(el => {
            el.disabled = true;
        });
        
        // 禁用其他操作按钮
generateBtn.disabled = true;
downloadAllBtn.disabled = true;
lockBtn.disabled = true;
        
        // 启用图片大小和位置调整控件
        preserveAspectRatio.disabled = false;
        imageWidth.disabled = false;
        imageHeight.disabled = false;
        imagePositionX.disabled = false;
        imagePositionY.disabled = false;
        
        // 加载保存的图片位置和大小
        imageWidth.value = savedImageWidth;
        imageHeight.value = savedImageHeight;
        imagePositionX.value = savedImagePositionX;
        imagePositionY.value = savedImagePositionY;
        imageWidthValue.textContent = savedImageWidth.toString();
        imageHeightValue.textContent = savedImageHeight.toString();
        imagePositionXValue.textContent = savedImagePositionX.toString();
        imagePositionYValue.textContent = savedImagePositionY.toString();
        
        // 应用保存的图片位置和大小
        letterPreview.style.backgroundPosition = savedImagePosition;
        letterPreview.style.backgroundSize = savedImageSize;
    } else {
        // 退出图片编辑模式
        imageEditBtn.textContent = '图片调整';
        previewStatus.textContent = '预览已解锁，可以编辑内容';
        previewStatus.className = 'status-info status-unlocked';
        
        // 保存当前图片位置和大小
        savedImageWidth = imageWidth.value;
        savedImageHeight = imageHeight.value;
        savedImagePositionX = imagePositionX.value;
        savedImagePositionY = imagePositionY.value;
        savedImagePosition = letterPreview.style.backgroundPosition;
        savedImageSize = letterPreview.style.backgroundSize;
        
        // 启用文字编辑
        letterPreview.contentEditable = 'true';
        
        // 启用所有文字编辑相关控件
        document.querySelectorAll('.setting-group input, .setting-group select, .setting-group textarea').forEach(el => {
            // 保持一些特殊控件的禁用状态
            if (el.id !== 'customTeacherName' || useCustomTeacher.checked) {
                el.disabled = false;
            }
            if (el.id === 'customTeacherName') {
                el.disabled = !useCustomTeacher.checked;
            }
            if (el.id === 'customTextArea') {
                el.disabled = !useCustomText.checked;
            }
        });
        
        // 启用其他操作按钮
        if (studentNames.length > 0) {
            downloadAllBtn.disabled = false;
        }
        generateBtn.disabled = false;
        lockBtn.disabled = false;
        
        // 禁用图片大小和位置调整控件
        preserveAspectRatio.disabled = true;
        imageWidth.disabled = true;
        imageHeight.disabled = true;
        imagePositionX.disabled = true;
        imagePositionY.disabled = true;
        
        // 重新应用样式
        applyTextStyles();
        updateMargin();
        updateLineSpacing();
        updateFirstLineIndent();
    }
}

// 更新图片位置
function updateImagePosition() {
    const xValue = imagePositionX.value;
    const yValue = imagePositionY.value;
    
    imagePositionXValue.textContent = xValue;
    imagePositionYValue.textContent = yValue;
    
    // 设置背景图片位置
    letterPreview.style.backgroundPosition = `${xValue}% ${yValue}%`;
}

// 更新图片大小
function updateImageSize() {
    const widthValue = imageWidth.value;
    const heightValue = imageHeight.value;
    
    imageWidthValue.textContent = widthValue;
    imageHeightValue.textContent = heightValue;
    
    // 设置背景图片大小
    if (preserveAspectRatio.checked) {
        // 如果是等比例调整，保持宽高比
        letterPreview.style.backgroundSize = `${widthValue}% auto`;
        // 同步高度滑块的值，使其显示实际比例
        imageHeight.value = widthValue;
        imageHeightValue.textContent = widthValue;
    } else {
        // 非等比例调整，分别设置宽高
        letterPreview.style.backgroundSize = `${widthValue}% ${heightValue}%`;
    }
}



// 批量下载所有学生信件 - 打包成ZIP文件
function downloadAllLetters() {
    if (studentNames.length === 0) {
        alert('请先输入学生姓名并生成信件');
        return;
    }
    
    if (studentNames.length > 50) {
        if (!confirm(`检测到${studentNames.length}个学生姓名，批量下载可能需要较长时间。确定要继续吗？`)) {
            return;
        }
    }
    
    // 显示进度条
    const progressBar = document.createElement('div');
    progressBar.className = 'download-progress';
    progressBar.innerHTML = `
        <div class="progress-header">正在收集信件并创建压缩包...</div>
        <div class="progress-bar">
            <div class="progress-fill" style="width: 0%"></div>
        </div>
        <div class="progress-text">0/${studentNames.length}</div>
    `;
    document.body.appendChild(progressBar);
    
    // 确保加载了所需的库
    Promise.all([loadHtml2canvas(), loadJSZip()])
        .then(() => {
            // 保存当前状态
            const originalIndex = currentStudentIndex;
            let completedCount = 0;
            const letterImages = []; // 存储所有图片数据
            const zip = new JSZip(); // 创建ZIP文件对象
            
            // 递归收集函数
            function collectNext(index) {
                if (index >= studentNames.length) {
                    // 所有图片收集完成，开始创建ZIP文件
                    createZipAndDownload();
                    return;
                }
                
                try {
                    // 切换到当前学生
                    currentStudentIndex = index;
                    updateLetterForCurrentStudent();
                    
                    // 增加延迟时间，确保DOM完全更新
                    setTimeout(() => {
                        // 强制重新渲染
                        letterPreview.style.display = 'none';
                        void letterPreview.offsetWidth; // 触发重排
                        letterPreview.style.display = '';
                         
                        // 获取预览元素的样式信息
                        const computedStyle = window.getComputedStyle(letterPreview);
                        const width = parseInt(computedStyle.width);
                        const height = parseInt(computedStyle.height);
                            
                        // 使用html2canvas将元素转换为图片，优化配置以消除白边
                        html2canvas(letterPreview, {
                            scale: 2, // 提高清晰度
                            useCORS: true,
                            allowTaint: true,
                            logging: true, // 启用日志以便调试
                            backgroundColor: '#ffffff', // 使用白色背景以匹配信件
                            width: width,
                            height: height,
                            x: 0,
                            y: 0,
                            scrollX: -window.scrollX,
                            scrollY: -window.scrollY,
                            windowWidth: document.documentElement.offsetWidth,
                            windowHeight: document.documentElement.offsetHeight,
                            ignoreElements: (element) => {
                                // 忽略可能导致白边的元素
                                return element.id === 'previewStatus' || element.className.includes('download-progress');
                            }
                        }).then(canvas => {
                            // 移除图片周围的白边 - 创建精确尺寸的新canvas
                            const newCanvas = document.createElement('canvas');
                            const ctx = newCanvas.getContext('2d');
                                 
                            // 设置新canvas尺寸与信件实际内容尺寸完全一致
                            newCanvas.width = width * 2; // 乘以scale值以保持清晰度
                            newCanvas.height = height * 2;
                                 
                            // 将原始canvas内容绘制到新canvas上，确保没有白边
                            ctx.drawImage(canvas, 0, 0, newCanvas.width, newCanvas.height);
                                 
                            // 存储图片数据
                            const imageData = newCanvas.toDataURL('image/png').split(';base64,')[1];
                            const fileName = `学生信件_${studentNames[index]}_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.png`;
                            console.log('收集到图片数据，长度:', imageData.length, '字符');
                            console.log('文件名:', fileName);
                            
                            // 确保letterImages是正确的数组
                            console.log('添加前letterImages长度:', letterImages.length);
                            letterImages.push({ name: fileName, data: imageData });
                            console.log('添加后letterImages长度:', letterImages.length);
                              
                            // 更新进度
                            completedCount++;
                            const progress = (completedCount / studentNames.length) * 100;
                            progressBar.querySelector('.progress-fill').style.width = `${progress}%`;
                            progressBar.querySelector('.progress-text').textContent = `${completedCount}/${studentNames.length}`;
                             
                            // 收集下一个
                            setTimeout(() => collectNext(index + 1), 1000);
                        }).catch(error => {
                            console.error(`收集第${index + 1}个学生信件失败:`, error);
                             
                            // 更新进度并继续
                            completedCount++;
                            const progress = (completedCount / studentNames.length) * 100;
                            progressBar.querySelector('.progress-fill').style.width = `${progress}%`;
                            progressBar.querySelector('.progress-text').textContent = `${completedCount}/${studentNames.length}`;
                             
                            // 继续收集下一个
                            setTimeout(() => collectNext(index + 1), 1000);
                        });
                    }, 1500);
                } catch (error) {
                    console.error(`处理第${index + 1}个学生信件时出错:`, error);
                    
                    // 继续收集下一个
                    setTimeout(() => collectNext(index + 1), 1000);
                }
            }
            
            // 创建ZIP文件并下载
                    function createZipAndDownload() {
                        try {
                            console.log('开始创建ZIP文件，收集到的图片数量:', letterImages.length);
                            console.log('letterImages内容:', letterImages);
                            
                            // 添加一个简单的文本文件作为测试
                            zip.file('test.txt', '这是一个测试文件内容，用于验证ZIP功能是否正常工作。');
                            
                            // 添加所有收集到的图片到ZIP文件
                            if (letterImages.length > 0) {
                                console.log('尝试添加图片到ZIP...');
                                
                                // 添加所有图片
                                letterImages.forEach((image, index) => {
                                    try {
                                        console.log(`添加第${index + 1}张图片:`, image.name);
                                        zip.file(image.name, image.data, { base64: true });
                                    } catch (err) {
                                        console.error(`添加第${index + 1}张图片失败:`, err);
                                    }
                                });
                            } else {
                                console.log('没有收集到图片数据，创建仅包含测试文件的ZIP');
                            }
                            
                            // 再次检查ZIP内容
                            console.log('添加文件后ZIP文件内容项数量:', Object.keys(zip.files).length);
                            console.log('添加文件后ZIP文件内容:', zip.files);
                            
                            // 生成ZIP文件名称
                    const zipFileName = `学生信件批量_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.zip`;
                    
                    // 检查ZIP内容
                    console.log('ZIP文件内容项数量:', Object.keys(zip.files).length);
                    console.log('ZIP文件内容:', zip.files);
                    
                    // 生成ZIP文件并下载
                    console.log('开始生成ZIP文件...');
                    zip.generateAsync({ type: 'blob', compression: 'DEFLATE' })
                        .then(content => {
                            console.log('ZIP文件生成成功，大小:', content.size, '字节');
                            // 恢复原始状态
                            currentStudentIndex = originalIndex;
                            updateLetterForCurrentStudent();
                            
                            // 创建下载链接
                            const link = document.createElement('a');
                            link.download = zipFileName;
                            link.href = URL.createObjectURL(content);
                            link.style.display = 'none';
                            document.body.appendChild(link);
                            
                            // 触发下载
                            link.click();
                            
                            // 清理
                            setTimeout(() => {
                                document.body.removeChild(link);
                                document.body.removeChild(progressBar);
                                URL.revokeObjectURL(content);
                                alert('所有信件已打包完成并开始下载！');
                            }, 500);
                        })
                        .catch(error => {
                            console.error('创建ZIP文件失败:', error);
                            
                            // 恢复原始状态
                            currentStudentIndex = originalIndex;
                            updateLetterForCurrentStudent();
                            
                            // 清理
                            setTimeout(() => {
                                document.body.removeChild(progressBar);
                                alert('创建压缩包失败！请重试。');
                            }, 500);
                        });
                } catch (error) {
                    console.error('创建ZIP文件时发生错误:', error);
                    
                    // 恢复原始状态
                    currentStudentIndex = originalIndex;
                    updateLetterForCurrentStudent();
                    
                    // 清理
                    setTimeout(() => {
                        document.body.removeChild(progressBar);
                        alert('创建压缩包失败！请重试。');
                    }, 500);
                }
            }
            
            // 开始收集图片
            collectNext(0);
        })
        .catch(error => {
            console.error('加载必要库文件失败:', error);
            document.body.removeChild(progressBar);
            alert('无法加载必要的库文件，请检查网络连接后重试。');
        });
}

// 尝试动态加载html2canvas库
function loadHtml2canvas() {
    // 检查是否已加载
    if (typeof html2canvas !== 'undefined') {
        return Promise.resolve();
    }
    
    return new Promise((resolve, reject) => {
        try {
            const script = document.createElement('script');
            script.src = 'https://html2canvas.hertzen.com/dist/html2canvas.min.js';
            script.onload = resolve;
            script.onerror = () => {
                console.warn('无法加载html2canvas库，将使用备用下载方式');
                resolve(); // 即使失败也继续
            };
            document.head.appendChild(script);
        } catch (error) {
            console.warn('加载html2canvas库时出错:', error);
            resolve(); // 即使失败也继续
        }
    });
}

// 尝试动态加载JSZip库
function loadJSZip() {
    // 检查是否已加载
    if (typeof JSZip !== 'undefined') {
        console.log('JSZip库已加载');
        return Promise.resolve();
    }
    
    return new Promise((resolve, reject) => {
        try {
            console.log('开始加载JSZip库');
            const script = document.createElement('script');
            // 使用多个CDN源以提高加载成功率
            const cdnSources = [
                'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
                'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'
            ];
            
            let currentSourceIndex = 0;
            
            function loadNextSource() {
                if (currentSourceIndex >= cdnSources.length) {
                    console.error('所有JSZip库CDN源加载失败');
                    reject(new Error('无法加载JSZip库'));
                    return;
                }
                
                const currentSource = cdnSources[currentSourceIndex];
                console.log(`尝试从${currentSource}加载JSZip库`);
                
                script.src = currentSource;
                script.onload = () => {
                    console.log(`成功从${currentSource}加载JSZip库`);
                    resolve();
                };
                script.onerror = () => {
                    console.error(`从${currentSource}加载JSZip库失败`);
                    currentSourceIndex++;
                    loadNextSource();
                };
                document.head.appendChild(script);
            }
            
            loadNextSource();
        } catch (error) {
            console.error('加载JSZip库时发生异常:', error);
            reject(error);
        }
    });
}

// 当文档加载完成后初始化
document.addEventListener('DOMContentLoaded', init);