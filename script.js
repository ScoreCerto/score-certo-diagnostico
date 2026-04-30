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
    body = `Olá ${nome},
            
            Obrigado por ter dedicado alguns minutos para responder o diagnóstico da Score Certo.
            
            Seu resultado chegou.
            
            Score ${score}/100, ZONA EM RISCO.
            
            Isso não significa que algo esteja errado na sua operação, significa que, neste momento, a sua empresa está tomando decisões sobre a base de clientes sem ter as informações necessárias para agir antes dos problemas, e não depois.
            
            E o que as suas respostas mostram é específico:
              - Há clientes na sua base que já decidiram sair, eles ainda não disseram.
              - Esse intervalo entre a decisão e o cancelamento dura em média 60 a 90 dias.
              - Sem um sistema de leitura da base, essa janela passa sem ação.
            
            A pergunta que fica. Quanto da sua receita atual está nessa janela agora?
            
            Se fizer sentido conversar, queremos entender melhor a sua operação, não para vender… para mostrar o que é possível enxergar com os dados que você já tem.
            
            Responda este email ou agenda direto pelo site, www.scorecerto.com.br.
            
            <strong>Aqui está o resultado completo do seu diagnóstico.</strong>
            (incluir imagem)
            
            Até breve`;
  } else if (scoreNum <= 69) {
    subject = `🟡 ${nome}, o seu diagnóstico mostra uma oportunidade clara.`;
    body = `Olá ${nome},
    
            Recebemos o seu diagnóstico e quisemos responder pessoalmente.
            
            Seu resultado.
            
            Score ${score}/100, ZONA DE ATENÇÃO.
            
            O que isso diz sobre sua operação, você já tem CS, tem processo, tem consciência de que reter clientes importa, isso não é pouco, pois a maioria das empresas não chega até aqui.
            
            Mas ainda há uma lacuna entre o que seu time faz e o que ele poderia fazer com dados estruturados, essa lacuna tem um custo invisível:
            
              - O CSM que passa a tarde num cliente que não precisava de atenção.
              - O upsell que não aconteceu porque ninguém sabia que aquele cliente estava pronto.
              - O churn que veio de uma conta que "parecia ok".
              
            A boa notícia, você está a um sistema de distância de transformar seu CS em motor de receita.
            
            Se seu time soubesse exatamente em quem focar hoje, o que mudaria nos seus resultados do mês?
            
            Queremos entender melhor sua operação, agenda 30 minutos conosco, www.scorecerto.com.br
            
            <strong>Aqui está o resultado completo do seu diagnóstico.</strong>
            (incluir imagem)
            
            Até breve`;
  } else {
    subject = `🟢 ${nome}, o seu resultado mostra maturidade e uma pergunta importante`;
    body = `Olá ${nome},
            
            O seu diagnóstico chegou e nos surpreendeu positivamente.
            
            Seu resultado.
            
            Score ${score}/100, ZONA SAUDÁVEL.
            
            Sua operação tem algo que a maioria das empresas não tem, estrutura, processo, visibilidade razoável, time de CS com consciência estratégica, isso é raro e tem valor real.
            
            Mas empresas neste nível geralmente descobrem que o próximo salto não vem de reter mais, vem de expandir melhor.
            
            Seus clientes mais saudáveis são seus melhores leads:
            
              - Já confiam em você.
              - Já integraram o que você entrega.
              - Já viram o resultado, e estão prontos para o próximo passo, mas provavelmente ninguém identificou o timing certo.
            
            A pergunta que fica, quanto da sua receita de expansão ainda está invisível na base que você já tem?
            
            Tenho algumas hipóteses sobre onde está esse potencial no seu segmento, queremos compartilhar em uma conversa de 30 minutos.
            
            <strong>Aqui está o resultado completo do seu diagnóstico.</strong>
            (incluir imagem)
            
            Até breve`;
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
  console.log('teamData:', teamData);
  sendToFormspree(teamData, FORMSPREE_URL_TEAM);

  // 2. Enviar email padronizado para o usuário (EmailJS - apenas usuário)
  const templateParams = {
    email: email,          
    nome: nome,
    empresa: empresa,
    diagnostico: diag,
    score: scoreVal,
    subject: emailContent.subject,
    email_body: emailContent.body,
  };
  console.log('templateParams (EmailJS):', templateParams);

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then((response) => {
      console.log('Email enviado ao usuário!', response.status, response.text);
      msg.style.display = 'block';
      // On success: set flag and update button text
      emailSent = true;
      buttons.forEach(btn => {
        btn.textContent = 'Emails enviados ✓';
      });
    }, (err) => {
      console.log('Erro ao enviar email:', err);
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
