const fs = require('fs');
const path = require('path');

// 설정 파일 읽기
const configPath = path.join(__dirname, 'config.json');
const templatePath = path.join(__dirname, 'Leadgen_Template.json');
const outputPath = path.join(__dirname, 'Leadgen_new.qsf');

try {
  // config.json 읽기
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  
  // 템플릿 파일 읽기
  let template = fs.readFileSync(templatePath, 'utf8');
  
  // 플레이스홀더 치환
  template = template.replace(/\$\{config\.surveyName\}/g, config.surveyName);
  template = template.replace(/\$\{config\.embeddedData\.client\}/g, config.embeddedData.client);
  template = template.replace(/\$\{config\.embeddedData\.purpose\}/g, config.embeddedData.purpose);
  template = template.replace(/\$\{config\.embeddedData\.service_name\}/g, config.embeddedData.service_name);
  template = template.replace(/\$\{config\.embeddedData\.survey_id\}/g, config.embeddedData.survey_id);
  
  // 결과 파일 저장
  fs.writeFileSync(outputPath, template, 'utf8');
  
  console.log('✅ 설정 파일이 성공적으로 병합되었습니다!');
  console.log(`📄 출력 파일: ${outputPath}`);
} catch (error) {
  console.error('❌ 오류 발생:', error.message);
  process.exit(1);
}
