// ── CONFIG: cole suas URLs aqui ──────────────────────────
const FORMSPREE_URL_TEAM   = 'https://formspree.io/f/mgorjlqe';

const EMAILJS_PUBLIC_KEY = '3ElaZB4xg6VONzQWh';
const EMAILJS_SERVICE_ID = 'service_2irszol';
const EMAILJS_TEMPLATE_ID = 'template_pmff3qi';
  emailjs.init(EMAILJS_PUBLIC_KEY);
// ─────────────────────────────────────────────────

function getEmailContent(diag, nome, score) {
  const scoreNum = parseInt(score);
  let subject, body;
  
  if (scoreNum <= 49) {
    subject = `🔴 ${nome}, o seu diagnóstico de previsibilidade chegou!`;
    body = `<p>Olá ${nome},</p>
<p>Obrigado por ter dedicado alguns minutos para responder o diagnóstico da Score Certo.</p>
<p>Seu resultado chegou.</p>
<p>Score <strong>${score}/100</strong>, <span style="color:#dc2626;">ZONA EM RISCO.</span></p>
<p>Isso não significa que algo esteja errado na sua operação, significa que, neste momento, a sua empresa está tomando decisões sobre a base de clientes sem ter as informações necessárias para agir antes dos problemas, e não depois.</p>
<p>E o que as suas respostas mostram é específico:</p>
<ul>
  <li>Há clientes na sua base que já decidiram sair, eles ainda não disseram.</li>
  <li>Esse intervalo entre a decisão e o cancelamento dura em média 60 a 90 dias.</li>
  <li>Sem um sistema de leitura da base, essa janela passa sem ação.</li>
</ul>
<p>A pergunta que fica. Quanto da sua receita atual está nessa janela agora?</p>
<p>Se fizer sentido conversar, queremos entender melhor a sua operação, não para vender… para mostrar o que é possível enxergar com os dados que você já tem.</p>
<p>Responda este email ou agenda direto pelo site, <a href="https://www.scorecerto.com.br">www.scorecerto.com.br</a>.</p>
<p><strong>Aqui está o resultado completo do seu diagnóstico.</strong></p>
<div style="max-width:70%;">
<div style="border:1px solid #fecaca;background:#fee2e2;padding:20px;border-radius:16px;margin:20px 0;">
  <div style="font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#dc2626;margin-bottom:10px;">Diagnóstico · Operação Exposta</div>
  <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
    <div style="width:72px;height:72px;border-radius:50%;background:rgba(220,38,38,.1);border:3px solid #dc2626;display:flex;flex-direction:column;align-items:center;justify-content:center;">
      <span style="font-size:28px;font-weight:700;color:#dc2626;">${score}</span>
      <span style="font-size:9px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:#7a8c7c;">/ 100</span>
    </div>
    <div style="font-size:22px;font-weight:600;line-height:1.2;color:#7f1d1d;">Sua base tem riscos que você ainda não consegue enxergar.</div>
  </div>
  <div style="font-size:14px;font-weight:300;color:#3a4a3c;line-height:1.8;">
    <p>Com base nas suas respostas, sua operação está tomando decisões sobre clientes sem as informações que precisaria para agir antes do problema. Isso não é falta de esforço é ausência de um sistema de leitura da base.</p>
    <p>O que poucas pessoas sabem: entre a decisão de cancelar e o cancelamento em si existe uma janela. Ela dura em média 60 a 90 dias. Empresas que conseguem agir nessa janela não têm times maiores, têm um método para enxergar o que a maioria não vê. Comportamento de uso, frequência de contato, padrão financeiro. Sinais que já existem nos seus dados hoje.</p>
    <p>Existe uma forma de transformar esses sinais em um número, um score que indica, cliente a cliente, quem precisa de atenção agora. Não amanhã. Agora.</p>
    <p><strong>Esse número muda a conversa dentro da empresa. E muda o resultado no fim do mês.</strong></p>
  </div>
  <div style="font-size:15px;font-style:italic;font-weight:400;color:#0c120d;line-height:1.65;padding:16px 18px;border-radius:8px;background:rgba(255,255,255,.6);border-left:3px solid #dc2626;margin-top:16px;">A pergunta que fica: quanto da sua receita atual está nessa janela de risco e você ainda não sabe?</div>
</div>
</div>
<p>Até breve</p>`;
  } else if (scoreNum <= 69) {
    subject = `🟡 ${nome}, o seu diagnóstico mostra uma oportunidade clara.`;
    body = `<p>Olá ${nome},</p>
<p>Recebemos o seu diagnóstico e quisemos responder pessoalmente.</p>
<p>Seu resultado.</p>
<p>Score <strong>${score}/100</strong>, <span style="color:#d97706;">ZONA DE ATENÇÃO.</span></p>
<p>O que isso diz sobre sua operação, você já tem CS, tem processo, tem consciência de que reter clientes importa, isso não é pouco, pois a maioria das empresas não chega até aqui.</p>
<p>Mas ainda há uma lacuna entre o que seu time faz e o que ele poderia fazer com dados estruturados, essa lacuna tem um custo invisível:</p>
<ul>
  <li>O CSM que passa a tarde num cliente que não precisava de atenção.</li>
  <li>O upsell que não aconteceu porque ninguém sabia que aquele cliente estava pronto.</li>
  <li>O churn que veio de uma conta que "parecia ok".</li>
</ul>
<p><strong>Você está a um sistema de distância de transformar seu CS em motor de receita.</strong></p>
<p>Se seu time soubesse exatamente em quem focar hoje, o que mudaria nos seus resultados do mês?</p>
<p>Queremos entender melhor sua operação, agenda 30 minutos conosco, <a href="https://www.scorecerto.com.br">www.scorecerto.com.br</a></p>
<p><strong>Aqui está o resultado completo do seu diagnóstico.</strong></p>
<div style="max-width:70%;">
<div style="border:1px solid rgba(217,119,6,.2);background:#fef3c7;padding:20px;border-radius:16px;margin:20px 0;">
  <div style="font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#d97706;margin-bottom:10px;">Diagnóstico · Base em Construção</div>
  <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
    <div style="width:72px;height:72px;border-radius:50%;background:rgba(217,119,6,.1);border:3px solid #d97706;display:flex;flex-direction:column;align-items:center;justify-content:center;">
      <span style="font-size:28px;font-weight:700;color:#d97706;">${score}</span>
      <span style="font-size:9px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:#7a8c7c;">/ 100</span>
    </div>
    <div style="font-size:22px;font-weight:600;line-height:1.2;color:#78350f;">Você tem o time. O que falta é o sistema.</div>
  </div>
  <div style="font-size:14px;font-weight:300;color:#3a4a3c;line-height:1.8;">
    <p>Sua operação já faz CS. Há processo, há esforço, há consciência de que reter clientes importa. Mas as decisões sobre quem priorizar, quando agir e onde está o maior risco ainda dependem de percepção não de dados estruturados.</p>
    <p>O custo invisível: o CSM que passa a tarde num cliente que não precisava de atenção enquanto outro, que estava sinalizando saída há semanas, não foi contactado. O upsell que não aconteceu porque o timing certo passou sem que ninguém notasse.</p>
    <p><strong>Você está a um sistema de distância de transformar CS em motor de receita.</strong></p>
  </div>
  <div style="font-size:15px;font-style:italic;font-weight:400;color:#0c120d;line-height:1.65;padding:16px 18px;border-radius:8px;background:rgba(255,255,255,.6);border-left:3px solid #d97706;margin-top:16px;">A pergunta que fica: se seu time soubesse exatamente em quem focar hoje, o que mudaria nos seus resultados deste mês?</div>
</div>
</div>
<p>Até breve</p>`;
  } else {
    subject = `🟢 ${nome}, o seu resultado mostra maturidade e uma pergunta importante`;
    body = `<p>Olá ${nome},</p>
<p>O seu diagnóstico chegou e nos surpreendeu positivamente.</p>
<p>Seu resultado.</p>
<p>Score <strong>${score}/100</strong>, <span style="color:#0d6b4f;">ZONA SAUDÁVEL.</span></p>
<p>Sua operação tem algo que a maioria das empresas não tem, estrutura, processo, visibilidade razoável, time de CS com consciência estratégica, isso é raro e tem valor real.</p>
<p>Mas empresas neste nível geralmente descobrem que o próximo salto não vem de reter mais, vem de expandir melhor.</p>
<p>Seus clientes mais saudáveis são seus melhores leads:</p>
<ul>
  <li>Já confiam em você.</li>
  <li>Já integraram o que você entrega.</li>
  <li>Já viram o resultado, e estão prontos para o próximo passo, mas provavelmente ninguém identificou o timing certo.</li>
</ul>
<p><strong>Empresas que chegam aqui e param de evoluir o sistema deixam a maior parte da receita da base intocada.</strong></p>
<p>A pergunta que fica, quanto da sua receita de expansão ainda está invisível mesmo com o time que você já tem?</p>
<p>Tenho algumas hipóteses sobre onde está esse potencial no seu segmento, queremos compartilhar em uma conversa de 30 minutos.</p>
<p><strong>Aqui está o resultado completo do seu diagnóstico.</strong></p>
<div style="max-width:70%;">
<div style="border:1px solid #b8dece;background:#e6f5ee;padding:20px;border-radius:16px;margin:20px 0;">
  <div style="font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#0d6b4f;margin-bottom:10px;">Diagnóstico · Potencial de Escala</div>
  <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
    <div style="width:72px;height:72px;border-radius:50%;background:rgba(29,158,117,.1);border:3px solid #1d9e75;display:flex;flex-direction:column;align-items:center;justify-content:center;">
      <span style="font-size:28px;font-weight:700;color:#0d6b4f;">${score}</span>
      <span style="font-size:9px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:#7a8c7c;">/ 100</span>
    </div>
    <div style="font-size:22px;font-weight:600;line-height:1.2;color:#0d6b4f;">Você retém bem. Mas está capturando toda a expansão possível?</div>
  </div>
  <div style="font-size:14px;font-weight:300;color:#3a4a3c;line-height:1.8;">
    <p>Sua operação tem algo que a maioria das empresas não tem: estrutura. Processo de CS, visibilidade razoável, alguma medição. Isso é mais raro do que parece e tem valor real.</p>
    <p>Mas empresas com esse nível de maturidade geralmente descobrem que o próximo salto não vem de reter mais vem de expandir com precisão. Seus clientes mais saudáveis são os leads mais qualificados que existem. Já confiam em você. Já integraram o que você entrega. Já viram resultado.</p>
    <p><strong>Empresas que chegam aqui e param de evoluir o sistema deixam a maior parte da receita da base intocada.</strong></p>
  </div>
  <div style="font-size:15px;font-style:italic;font-weight:400;color:#0c120d;line-height:1.65;padding:16px 18px;border-radius:8px;background:rgba(255,255,255,.6);border-left:3px solid #1d9e75;margin-top:16px;">A pergunta que fica: quanto da sua receita de expansão ainda está invisível mesmo com o time que você já tem?</div>
</div>
</div>
<p>Até breve</p>`;
  }
  
  return { subject, body };
}

let emailSent = false; 

const scores = {q1:null,q2:null,q3:null,q4:null,q5:null,q6:null,q7:null,q8:null};
const weights = {
  'Visibilidade da base': 30,
  'Processo de CS': 25,
  'Dados disponíveis': 20,
  'Medição de churn': 15,
  'Gestão de risco': 10
};

function selectOpt(el, qName, pts) {
  document.querySelectorAll('#'+qName+' .radio-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  scores[qName] = pts;
  
  // Limpar erro da etapa correspondente
  const stepMap = {q1:1, q2:1, q3:2, q4:3, q5:3, q6:4, q7:5, q8:6};
  const stepNumber = stepMap[qName];
  if (stepNumber) {
     const errorDiv = document.getElementById('error-step' + stepNumber);
     if (errorDiv) {
        errorDiv.style.display = 'none';
     }
     document.getElementById(qName).style.borderColor = '';
  }
}

function goStep(n) {
  document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
  document.getElementById('s'+n).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}

function collectLead(total) {
  const diag = total <= 49 ? 'Em Risco' : total <= 69 ? 'Atenção' : 'Saudável';
  return {
    nome:         document.getElementById('id-nome')?.value || '',
    empresa:      document.getElementById('id-empresa')?.value || '',
    cargo:        document.getElementById('id-cargo')?.value || '',
    segmento:     document.getElementById('id-segmento')?.value || '',
    funcionarios: document.getElementById('id-funcionarios')?.value || '',
    email:        document.getElementById('id-email')?.value || '',
    score:        total,
    diagnostico:  diag,
    q1: scores.q1, q2: scores.q2, q3: scores.q3,
    q4: scores.q4, q5: scores.q5, q6: scores.q6,
    q7: scores.q7, q8: scores.q8,
    data: new Date().toLocaleString('pt-BR'),
  };
}

function sendToFormspree(data, url) {
  const formUrl = url || FORMSPREE_URL_TEAM;
  if (formUrl.includes('SEU_FORM_ID')) return; // não configurado ainda
  fetch(formUrl, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
    body: JSON.stringify(data)
  }).catch(() => {});
}

function calcScore() {
   // Validar etapa 0 (identificação) se ainda não foi validada
   if (!validateStep0()) {
      return;
   }
   
   // Validar todas as etapas de perguntas
   const step1Valid = validateQuestionStep(1);
   const step2Valid = validateQuestionStep(2);
   const step3Valid = validateQuestionStep(3);
   const step4Valid = validateQuestionStep(4);
   const step5Valid = validateQuestionStep(5);
   const step6Valid = validateQuestionStep(6);
   
   if (!step1Valid || !step2Valid || !step3Valid || !step4Valid || !step5Valid || !step6Valid) {
      const errorDiv = document.getElementById('error-step6');
      errorDiv.textContent = 'Por favor, responda todas as perguntas antes de continuar.';
      errorDiv.style.display = 'block';
      return;
   }
   
   const total = Object.values(scores).reduce((a,b)=>a+(b||0),0);
   const diag = total <= 49 ? 'Em Risco' : total <= 69 ? 'Atenção' : 'Saudável';
   const lead = collectLead(total);
   const emoji = diag==='Em Risco'?'🔴':diag==='Atenção'?'🟡':'🟢';
   lead._subject = `${emoji} [ScoreCerto] Diagnóstico: ${diag} · score ${total} · ${lead.empresa||lead.email}`;

   document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
   document.querySelectorAll('.result-screen').forEach(r=>r.classList.remove('active'));

   if (total <= 49) {
      document.getElementById('score-risk').textContent = total;
      document.getElementById('r-risk').classList.add('active');
   } else if (total <= 69) {
      document.getElementById('score-attn').textContent = total;
      document.getElementById('r-attn').classList.add('active');
   } else {
      document.getElementById('score-good').textContent = total;
      document.getElementById('r-good').classList.add('active');
   }
   window.scrollTo({top:0,behavior:'smooth'});
}

function goResult(id) {
  document.querySelectorAll('.result-screen').forEach(r => r.classList.remove('active'));
  if (id) document.getElementById(id).classList.add('active');
}
function submitCta(type) {
  // Prevent multiple clicks
  if (emailSent) {
    const email = document.getElementById('id-email')?.value || '';
    alert('Emails já foram enviados para ' + email);
    return;
  }

  const msg = document.getElementById('cta-msg-'+type);

  const email = document.getElementById('id-email')?.value || '';
  const nome    = document.getElementById('id-nome')?.value || '';
  const empresa = document.getElementById('id-empresa')?.value || '';

  // Calcular score e diagnóstico diretamente dos scores acumulados
  const total = Object.values(scores).reduce((a,b) => a+(b||0), 0);
  const scoreVal = total.toString();
  const diag = total <= 49 ? 'Em Risco' : total <= 69 ? 'Atenção' : 'Saudável';

  // Disable buttons immediately to prevent double-click
  const buttons = document.querySelectorAll('.cta-btn');
  buttons.forEach(btn => {
    btn.disabled = true;
    btn.style.opacity = '0.6';
    btn.style.cursor = 'not-allowed';
    btn.dataset.originalText = btn.textContent; // store original text
    btn.textContent = 'Enviando...';
  });

  // 1. Enviar email para a equipe interna (Formspree - apenas equipe)
  const emailContent = getEmailContent(diag, nome, scoreVal);
  const teamData = {
    _subject: emailContent.subject,
    _replyto: email, // Para equipe responder ao usuário
    nome,
    empresa,
    email,
    score: scoreVal,
    diagnostico: diag,
    cta_clicado: 'sim',
    data: new Date().toLocaleString('pt-BR'),
  };
  sendToFormspree(teamData, FORMSPREE_URL_TEAM);

  // 2. Enviar email padronizado para o usuário (EmailJS - apenas usuário)
  // Envia HTML diretamente (template do EmailJS deve usar {{{email_body}}})
  const templateParams = {
    email: email,          
    nome: nome,
    empresa: empresa,
    diagnostico: diag,
    score: scoreVal,
    subject: emailContent.subject,
    email_body: emailContent.body,  // HTML
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then((response) => {
      msg.style.display = 'block';
      // On success: set flag and update button text
      emailSent = true;
      buttons.forEach(btn => {
        btn.textContent = 'Emails enviados ✓';
      });
    }, (err) => {
      msg.style.display = 'block';
      // On error: re-enable buttons to allow retry
      buttons.forEach(btn => {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
        btn.textContent = btn.dataset.originalText || 'Quero mapear o que ainda não estou capturando →';
      });
    });
 
}

function validateStep0() {
   const nome = document.getElementById('id-nome')?.value?.trim() || '';
   const empresa = document.getElementById('id-empresa')?.value?.trim() || '';
   const email = document.getElementById('id-email')?.value?.trim() || '';
   const cargo = document.getElementById('id-cargo')?.value || '';
   const segmento = document.getElementById('id-segmento')?.value || '';
   const funcionarios = document.getElementById('id-funcionarios')?.value || '';
   
   const errorDiv = document.getElementById('error-step0');
   
   if (!nome) {
      errorDiv.textContent = 'Por favor, informe seu nome completo.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   if (!empresa) {
      errorDiv.textContent = 'Por favor, informe o nome da sua empresa.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   if (!email) {
      errorDiv.textContent = 'Por favor, informe seu e-mail corporativo.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   // Validação básica de e-mail
   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if (!emailRegex.test(email)) {
      errorDiv.textContent = 'Por favor, informe um e-mail válido.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   if (!cargo) {
      errorDiv.textContent = 'Por favor, selecione seu cargo.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   if (!segmento) {
      errorDiv.textContent = 'Por favor, selecione o segmento da sua empresa.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   if (!funcionarios) {
      errorDiv.textContent = 'Por favor, selecione o número de funcionários.';
      errorDiv.style.display = 'block';
      return false;
   }
   
   errorDiv.style.display = 'none';
   return true;
}

// Validação das etapas de perguntas (1-6)
function validateQuestionStep(stepNumber) {
   let isValid = true;
   let errorMessage = '';
   
   switch(stepNumber) {
      case 1:
         // Etapa 1: q1 e q2
         if (!document.querySelector('#q1 input[name="q1"]:checked')) {
            isValid = false;
            document.getElementById('q1').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre risco de cancelamento.\n';
         } else {
            document.getElementById('q1').style.borderColor = '';
         }
         
         if (!document.querySelector('#q2 input[name="q2"]:checked')) {
            isValid = false;
            document.getElementById('q2').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre potencial de ampliação.\n';
         } else {
            document.getElementById('q2').style.borderColor = '';
         }
         break;
         
      case 2:
         // Etapa 2: q3
         if (!document.querySelector('#q3 input[name="q3"]:checked')) {
            isValid = false;
            document.getElementById('q3').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre contato com clientes.\n';
         } else {
            document.getElementById('q3').style.borderColor = '';
         }
         break;
         
      case 3:
         // Etapa 3: q4 e q5
         if (!document.querySelector('#q4 input[name="q4"]:checked')) {
            isValid = false;
            document.getElementById('q4').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre priorização de clientes.\n';
         } else {
            document.getElementById('q4').style.borderColor = '';
         }
         
         if (!document.querySelector('#q5 input[name="q5"]:checked')) {
            isValid = false;
            document.getElementById('q5').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre o trabalho do time de CS.\n';
         } else {
            document.getElementById('q5').style.borderColor = '';
         }
         break;
         
      case 4:
         // Etapa 4: q6
         if (!document.querySelector('#q6 input[name="q6"]:checked')) {
            isValid = false;
            document.getElementById('q6').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre dados disponíveis.\n';
         } else {
            document.getElementById('q6').style.borderColor = '';
         }
         break;
         
      case 5:
         // Etapa 5: q7
         if (!document.querySelector('#q7 input[name="q7"]:checked')) {
            isValid = false;
            document.getElementById('q7').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre medição de churn.\n';
         } else {
            document.getElementById('q7').style.borderColor = '';
         }
         break;
         
      case 6:
         // Etapa 6: q8
         if (!document.querySelector('#q8 input[name="q8"]:checked')) {
            isValid = false;
            document.getElementById('q8').style.borderColor = 'var(--red)';
            errorMessage += 'Por favor, selecione uma opção para a pergunta sobre gestão de risco.\n';
         } else {
            document.getElementById('q8').style.borderColor = '';
         }
         break;
   }
   
   const errorDiv = document.getElementById('error-step' + stepNumber);
   if (errorDiv) {
      if (!isValid) {
         errorDiv.textContent = errorMessage;
         errorDiv.style.display = 'block';
      } else {
         errorDiv.style.display = 'none';
      }
   }
   
   return isValid;
}

function clearErrorStyle(elementId) {
   const element = document.getElementById(elementId);
   if (element) {
      element.style.borderColor = '';
   }
}
