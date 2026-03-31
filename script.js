// 肌少症风险自测计算器
function calculateRisk() {
    const age = parseInt(document.getElementById('age').value);
    const calfCircumference = parseFloat(document.getElementById('calf-circumference').value);
    const gripStrength = parseFloat(document.getElementById('grip-strength').value);
    const resultDiv = document.getElementById('result');
    const calculateBtn = document.getElementById('calculate-btn');
    
    // 验证输入
    if (isNaN(age) || isNaN(calfCircumference) || isNaN(gripStrength)) {
        resultDiv.innerHTML = '请填写所有必填项';
        resultDiv.className = 'result';
        return;
    }
    
    // 显示加载状态
    calculateBtn.disabled = true;
    calculateBtn.textContent = '评估中...';
    resultDiv.innerHTML = '正在评估风险，请稍候...';
    resultDiv.className = 'result';
    
    // 模拟计算延迟，提升用户体验
    setTimeout(() => {
        // 计算风险等级
        let riskLevel = 'low';
        let riskMessage = '';
        
        // 基于年龄、小腿围和握力的风险评估
        if (age >= 60) {
            if (calfCircumference < 34 || gripStrength < 25) {
                riskLevel = 'high';
                riskMessage = '您的肌少症风险较高，建议尽快咨询医生并开始干预训练。';
            } else if (calfCircumference < 36 || gripStrength < 28) {
                riskLevel = 'medium';
                riskMessage = '您的肌少症风险中等，建议开始进行力量训练和调整饮食。';
            } else {
                riskLevel = 'low';
                riskMessage = '您的肌少症风险较低，建议保持健康的生活方式和定期锻炼。';
            }
        } else if (age >= 40) {
            if (calfCircumference < 35 || gripStrength < 28) {
                riskLevel = 'medium';
                riskMessage = '您的肌少症风险中等，建议开始进行力量训练和调整饮食。';
            } else {
                riskLevel = 'low';
                riskMessage = '您的肌少症风险较低，建议保持健康的生活方式和定期锻炼。';
            }
        } else {
            riskLevel = 'low';
            riskMessage = '您的年龄较小，肌少症风险较低，但建议保持健康的生活方式和定期锻炼。';
        }
        
        // 显示结果
        resultDiv.innerHTML = riskMessage;
        resultDiv.className = `result ${riskLevel}`;
        
        // 恢复按钮状态
        calculateBtn.disabled = false;
        calculateBtn.textContent = '评估风险';
    }, 800);
}

// 营养方案展开/收起功能
function toggleNutritionDetails() {
    const details = document.getElementById('nutrition-details');
    const toggleIcon = document.querySelector('.toggle-icon');
    
    details.classList.toggle('active');
    toggleIcon.classList.toggle('active');
}

// 事件监听器
document.addEventListener('DOMContentLoaded', function() {
    // 风险计算器按钮点击事件
    const calculateBtn = document.getElementById('calculate-btn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateRisk);
    }
    
    // 营养方案展开/收起点击事件
    const nutritionToggle = document.getElementById('nutrition-toggle');
    if (nutritionToggle) {
        nutritionToggle.addEventListener('click', toggleNutritionDetails);
    }
    
    // 为训练处方卡片添加动画效果
    const prescriptionCards = document.querySelectorAll('.prescription-card');
    prescriptionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        });
    });
});