document.addEventListener('DOMContentLoaded', () => {
  // Navigation active links on scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // Participant Data for Usability Test Section
  const participantData = {
    p1: {
      name: "Participant 1 (Commuter, 28)",
      sus: 42,
      time: "4.2 mins",
      completion: "Completed with high frustration",
      quote: "The interface kept hiding options behind tiny menus. I almost missed my train because the ticket verification timed out without telling me what was wrong.",
      successList: [true, false, false]
    },
    p2: {
      name: "Participant 2 (Senior Traveler, 67)",
      sus: 25,
      time: "8.5 mins (DNF)",
      completion: "Did Not Finish (Abandoned checkout)",
      quote: "I couldn't read the labels at all. The blue text on the black background was like trying to read in the dark, and when I clicked the button, nothing happened.",
      successList: [false, false, false]
    },
    p3: {
      name: "Participant 3 (Tourist, 35)",
      sus: 55,
      time: "3.8 mins",
      completion: "Completed with assistance",
      quote: "I wasn't sure if I bought a single ticket or a day pass. The confirmation page is just a wall of gray text with no ticket barcode.",
      successList: [true, true, false]
    },
    p4: {
      name: "Participant 4 (A11y/Screen Reader User, 41)",
      sus: 12,
      time: "Abandoned (10 mins)",
      completion: "Abandoned at ticket selection",
      quote: "My screen reader just read 'unlabelled button' seven times. Keyboard navigation skipped the main checkout button entirely.",
      successList: [false, false, false]
    },
    p5: {
      name: "Participant 5 (Regular Commuter, 31)",
      sus: 65,
      time: "2.5 mins",
      completion: "Completed with mild annoyance",
      quote: "I use this daily and still make mistakes. The touch zones are so small I frequently hit 'Cancel' instead of 'Proceed'.",
      successList: [true, true, true]
    }
  };

  // Interactive Participant Switcher
  const cards = document.querySelectorAll('.participant-card-trigger');
  const detailsName = document.getElementById('part-details-name');
  const detailsSus = document.getElementById('part-details-sus');
  const detailsTime = document.getElementById('part-details-time');
  const detailsStatus = document.getElementById('part-details-status');
  const detailsQuote = document.getElementById('part-details-quote');
  
  if (cards.length > 0) {
    cards.forEach(card => {
      card.addEventListener('click', () => {
        // Toggle active style
        cards.forEach(c => c.classList.remove('active-card'));
        card.classList.add('active-card');
        
        // Load data
        const id = card.dataset.participant;
        const data = participantData[id];
        
        detailsName.textContent = data.name;
        detailsSus.textContent = `SUS Score: ${data.sus}/100`;
        detailsTime.textContent = data.time;
        detailsStatus.textContent = data.completion;
        detailsQuote.textContent = `"${data.quote}"`;

        // Update task icons
        data.successList.forEach((success, idx) => {
          const indicator = document.getElementById(`task-ind-${idx+1}`);
          if (indicator) {
            if (success) {
              indicator.innerHTML = '<span class="participant-dot success"></span> Success';
            } else {
              indicator.innerHTML = '<span class="participant-dot fail"></span> Failed / Frustrated';
            }
          }
        });
      });
    });
  }

  // --- BEFORE / AFTER PROTOTYPE SIMULATOR ---
  const btnBefore = document.getElementById('btn-show-before');
  const btnAfter = document.getElementById('btn-show-after');
  const simBefore = document.getElementById('sim-before');
  const simAfter = document.getElementById('sim-after');
  const explBefore = document.getElementById('expl-before');
  const explAfter = document.getElementById('expl-after');

  if (btnBefore && btnAfter) {
    btnBefore.addEventListener('click', () => {
      btnBefore.classList.add('active-before');
      btnAfter.classList.remove('active-after');
      simBefore.style.display = 'flex';
      simAfter.style.display = 'none';
      explBefore.style.display = 'block';
      explAfter.style.display = 'none';
    });

    btnAfter.addEventListener('click', () => {
      btnAfter.classList.add('active-after');
      btnBefore.classList.remove('active-before');
      simBefore.style.display = 'none';
      simAfter.style.display = 'flex';
      explBefore.style.display = 'none';
      explAfter.style.display = 'block';
    });
  }

  // Before Simulator Logic
  let beforeSelectedTicket = null;
  const beforeTickets = document.querySelectorAll('.confusing-option-btn');
  const beforeSubmit = document.getElementById('before-submit-btn');
  const beforeFeedback = document.getElementById('before-feedback');

  beforeTickets.forEach(btn => {
    btn.addEventListener('click', () => {
      beforeTickets.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      beforeSelectedTicket = btn.dataset.ticket;
    });
  });

  if (beforeSubmit) {
    beforeSubmit.addEventListener('click', () => {
      const email = document.getElementById('before-email-input').value;
      beforeFeedback.style.display = 'none';

      if (!beforeSelectedTicket) {
        beforeFeedback.textContent = "Error code: 403x. Selection invalid.";
        beforeFeedback.style.display = 'block';
        return;
      }
      if (!email || !email.includes('@')) {
        beforeFeedback.textContent = "Field is required.";
        beforeFeedback.style.display = 'block';
        return;
      }

      // Simulate a random frustrating checkout timeout
      beforeFeedback.textContent = "Processing...";
      beforeFeedback.style.display = 'block';
      beforeFeedback.style.color = '#cbd5e1';

      setTimeout(() => {
        beforeFeedback.textContent = "Connection timed out. Please try again later.";
        beforeFeedback.style.color = '#f43f5e';
      }, 1500);
    });
  }

  // After Simulator Logic
  let afterStep = 1;
  let afterSelectedTicket = null;
  const afterStepItems = document.querySelectorAll('.progress-step-item');
  const afterTicketCards = document.querySelectorAll('.ticket-card');
  const afterSubmit = document.getElementById('after-submit-btn');
  const afterEmailInput = document.getElementById('after-email-input');
  
  // Simulator Screens
  const screenSelect = document.getElementById('after-screen-select');
  const screenDetails = document.getElementById('after-screen-details');
  const screenSuccess = document.getElementById('after-screen-success');

  afterTicketCards.forEach(card => {
    card.addEventListener('click', () => {
      afterTicketCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      afterSelectedTicket = card.dataset.ticket;
      
      // Auto advance step with minor delay for good feel
      setTimeout(() => {
        goToStep(2);
      }, 400);
    });
  });

  function goToStep(step) {
    afterStep = step;
    
    // Update step header
    afterStepItems.forEach((item, idx) => {
      if (idx + 1 <= step) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Toggle screen views
    if (step === 1) {
      screenSelect.style.display = 'flex';
      screenDetails.style.display = 'none';
      screenSuccess.style.display = 'none';
    } else if (step === 2) {
      screenSelect.style.display = 'none';
      screenDetails.style.display = 'flex';
      screenSuccess.style.display = 'none';
      afterEmailInput.focus();
    } else if (step === 3) {
      screenSelect.style.display = 'none';
      screenDetails.style.display = 'none';
      screenSuccess.style.display = 'flex';
    }
  }

  // Back buttons inside simulator
  const simBackTo1 = document.getElementById('sim-back-to-1');
  if (simBackTo1) {
    simBackTo1.addEventListener('click', () => {
      goToStep(1);
    });
  }

  const simReset = document.getElementById('sim-reset');
  if (simReset) {
    simReset.addEventListener('click', () => {
      afterSelectedTicket = null;
      afterTicketCards.forEach(c => c.classList.remove('selected'));
      document.getElementById('after-email-input').value = '';
      goToStep(1);
    });
  }

  if (afterSubmit) {
    afterSubmit.addEventListener('click', () => {
      const email = afterEmailInput.value;
      const errorMsg = document.getElementById('after-error-msg');
      errorMsg.style.display = 'none';
      afterEmailInput.removeAttribute('aria-invalid');

      if (!email || !email.includes('@')) {
        errorMsg.textContent = "Please enter a valid email address (e.g. name@domain.com)";
        errorMsg.style.display = 'block';
        afterEmailInput.setAttribute('aria-invalid', 'true');
        return;
      }

      // Successful simulation
      afterSubmit.textContent = "Processing securely...";
      afterSubmit.disabled = true;

      setTimeout(() => {
        afterSubmit.textContent = "Complete Purchase";
        afterSubmit.disabled = false;
        
        // Show success screen
        const confEmail = document.getElementById('conf-email');
        if (confEmail) confEmail.textContent = email;
        goToStep(3);
      }, 1200);
    });
  }
});
