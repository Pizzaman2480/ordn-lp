const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const labels = {
  company: '会社名',
  name: 'お名前',
  email: 'メールアドレス',
  phone: '電話番号',
  employees: '従業員数',
  message: 'ご相談内容',
  privacy_consent: '個人情報の取り扱いへの同意',
};

function sendJson(response, statusCode, body){
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(body));
}

async function readBody(request){
  if(request.body && typeof request.body === 'object') return request.body;
  if(typeof request.body === 'string') return JSON.parse(request.body || '{}');

  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const rawBody = Buffer.concat(chunks).toString('utf8');
  return rawBody ? JSON.parse(rawBody) : {};
}

function text(value){
  return String(value || '').trim();
}

module.exports = async function handler(request, response){
  if(request.method !== 'POST'){
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, {
      success: false,
      message: '許可されていないリクエストです。',
    });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if(!accessKey){
    return sendJson(response, 503, {
      success: false,
      message: 'フォームの送信設定が未完了です。管理者にお問い合わせください。',
    });
  }

  let body;
  try{
    body = await readBody(request);
  }catch(error){
    return sendJson(response, 400, {
      success: false,
      message: '送信内容を読み取れませんでした。',
    });
  }

  if(body.botcheck){
    return sendJson(response, 200, { success: true });
  }

  const requiredFields = ['company', 'name', 'email', 'phone', 'employees', 'message', 'privacy_consent'];
  const missingField = requiredFields.find(field=>!text(body[field]));

  if(missingField){
    return sendJson(response, 400, {
      success: false,
      message: `${labels[missingField]}を入力してください。`,
    });
  }

  const payload = {
    access_key: accessKey,
    subject: text(body.subject) || 'ORDN LPからのお問い合わせ',
    from_name: text(body.from_name) || 'ORDN LP',
    name: text(body.name),
    email: text(body.email),
    phone: text(body.phone),
    message: [
      `会社名: ${text(body.company)}`,
      `お名前: ${text(body.name)}`,
      `メールアドレス: ${text(body.email)}`,
      `電話番号: ${text(body.phone)}`,
      `従業員数: ${text(body.employees)}`,
      '',
      'ご相談内容:',
      text(body.message),
    ].join('\n'),
    company: text(body.company),
    employees: text(body.employees),
    '会社名': text(body.company),
    'お名前': text(body.name),
    'メールアドレス': text(body.email),
    '電話番号': text(body.phone),
    '従業員数': text(body.employees),
    'ご相談内容': text(body.message),
    '個人情報の取り扱いへの同意': text(body.privacy_consent),
  };

  try{
    const web3formsResponse = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const result = await web3formsResponse.json().catch(()=>({}));

    if(!web3formsResponse.ok || result.success === false){
      return sendJson(response, 502, {
        success: false,
        message: result.message || '送信できませんでした。時間をおいて再度お試しください。',
      });
    }

    return sendJson(response, 200, { success: true });
  }catch(error){
    return sendJson(response, 502, {
      success: false,
      message: '送信できませんでした。時間をおいて再度お試しください。',
    });
  }
};
