document.addEventListener('DOMContentLoaded', () => {
    /* -------------------------------------------------------------------------- */
    /* Theme Toggle Logic                                                         */
    /* -------------------------------------------------------------------------- */
    const themeBtns = document.querySelectorAll('.theme-toggle-btn');
    
    const updateThemeIcons = (isDark) => {
        themeBtns.forEach(btn => {
            const svg = btn.querySelector('svg');
            if (svg) {
                if (isDark) {
                    // Moon icon (approximated for dark mode)
                    svg.innerHTML = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>';
                } else {
                    // Sun icon
                    svg.innerHTML = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>';
                }
            }
        });
    };

    // Initialize icons based on current theme
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateThemeIcons(currentTheme === 'dark');

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const html = document.documentElement;
            const isDark = html.classList.toggle('dark');
            const newTheme = isDark ? 'dark' : 'light';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcons(isDark);
        });
    });

    /* -------------------------------------------------------------------------- */
    /* Mobile Menu Logic                                                          */
    /* -------------------------------------------------------------------------- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            
            // Swap icon between Menu and X
            const svg = mobileMenuBtn.querySelector('svg');
            if (svg) {
                if (isHidden) {
                    // Menu icon
                    svg.innerHTML = '<path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path>';
                } else {
                    // X icon
                    svg.innerHTML = '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>';
                }
            }
        });
        
        mobileMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A' || e.target === mobileMenu) {
                mobileMenu.classList.add('hidden');
                const svg = mobileMenuBtn.querySelector('svg');
                if (svg) {
                    svg.innerHTML = '<path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path>';
                }
            }
        });
    }

    /* -------------------------------------------------------------------------- */
    /* Chatbot Modal Logic                                                        */
    /* -------------------------------------------------------------------------- */
    const chatToggleBtn = document.getElementById('chat-toggle-btn');
    const chatCloseBtn = document.getElementById('chat-close');
    const chatbotModal = document.getElementById('chatbot-modal');
    
    if (chatToggleBtn && chatbotModal) {
        chatToggleBtn.addEventListener('click', () => {
            chatbotModal.classList.remove('hidden');
            // Remove the empty div initially placed inside messages to allow clean append
            const msgs = document.getElementById('chat-messages');
            if(msgs && msgs.children.length === 2 && msgs.children[1].innerHTML === "") {
                 msgs.removeChild(msgs.children[1]);
            }
        });
    }

    if (chatCloseBtn && chatbotModal) {
        chatCloseBtn.addEventListener('click', () => {
            chatbotModal.classList.add('hidden');
        });
        // Optional: close on clicking outside
        chatbotModal.addEventListener('click', (e) => {
            if (e.target === chatbotModal) {
                chatbotModal.classList.add('hidden');
            }
        });
    }

    /* -------------------------------------------------------------------------- */
    /* Chatbot Messaging Logic                                                    */
    /* -------------------------------------------------------------------------- */
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    let chatHistory = [];

    const appendMessage = (role, content) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `flex gap-3 ${role === 'user' ? 'justify-end' : ''}`;
        
        let innerHTML = '';
        if (role === 'assistant') {
            innerHTML = `
                <div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center shrink-0 border border-outline-variant/20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot text-primary"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg>
                </div>
                <div class="bg-surface-container border border-outline-variant/10 rounded-2xl rounded-tl-sm p-4 text-sm text-on-surface-variant max-w-[85%]">
                    ${content}
                </div>
            `;
        } else {
            innerHTML = `
                <div class="bg-primary/10 border border-primary/20 text-on-surface rounded-2xl rounded-tr-sm p-4 text-sm max-w-[85%]">
                    ${content}
                </div>
                <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user text-primary"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
            `;
        }
        
        msgDiv.innerHTML = innerHTML;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showLoading = () => {
        const loadingDiv = document.createElement('div');
        loadingDiv.id = 'chat-loading';
        loadingDiv.className = 'flex gap-3';
        loadingDiv.innerHTML = `
            <div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center shrink-0 border border-outline-variant/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot text-primary"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg>
            </div>
            <div class="bg-surface-container border border-outline-variant/10 rounded-2xl rounded-tl-sm p-4 text-sm text-on-surface-variant flex items-center gap-1">
                <span class="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                <span class="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
                <span class="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style="animation-delay: 0.4s"></span>
            </div>
        `;
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const removeLoading = () => {
        const loadingDiv = document.getElementById('chat-loading');
        if (loadingDiv) {
            loadingDiv.remove();
        }
    };

    const handleSendMessage = async (message) => {
        if (!message.trim()) return;

        // Remove initial prompt buttons if they are still there
        const initialPrompts = chatMessages.querySelector('.text-center');
        if (initialPrompts) {
            initialPrompts.remove();
        }

        appendMessage('user', message);
        chatHistory.push({ role: 'user', content: message });
        
        showLoading();

        try {
            const response = await fetch('/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: message,
                    history: chatHistory
                })
            });

            if (!response.ok) throw new Error('Failed to fetch response');
            
            const data = await response.json();
            
            removeLoading();
            
            if (data.reply) {
                appendMessage('assistant', data.reply);
                chatHistory.push({ role: 'assistant', content: data.reply });
            } else {
                appendMessage('assistant', 'Sorry, I could not process your request at this time.');
            }

        } catch (error) {
            console.error('Chat error:', error);
            removeLoading();
            appendMessage('assistant', 'An error occurred while trying to communicate with the server.');
        }
    };

    if (chatForm && chatInput) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = chatInput.value;
            chatInput.value = '';
            handleSendMessage(message);
        });
    }

    /* -------------------------------------------------------------------------- */
    /* Quick Prompt Buttons                                                       */
    /* -------------------------------------------------------------------------- */
    const quickPrompts = document.querySelectorAll('.quick-prompt-btn');
    quickPrompts.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (chatInput) {
                chatInput.value = btn.textContent.trim();
                chatInput.focus();
            }
        });
    });

    /* -------------------------------------------------------------------------- */
    /* Resume Zoom Logic                                                          */
    /* -------------------------------------------------------------------------- */
    const zoomInBtns = document.querySelectorAll('.zoom-in-btn');
    const zoomOutBtns = document.querySelectorAll('.zoom-out-btn');
    const zoomContainer = document.getElementById('resume-zoom-container');
    const zoomText = document.getElementById('zoom-level-text');
    let currentZoom = 1.0;

    const updateZoom = () => {
        if (zoomContainer) {
            zoomContainer.style.transform = `scale(${currentZoom.toFixed(1)})`;
        }
        if (zoomText) {
            zoomText.textContent = `${Math.round(currentZoom * 100)}%`;
        }
    };

    zoomInBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentZoom < 2.0) {
                currentZoom += 0.1;
                updateZoom();
            }
        });
    });

    zoomOutBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentZoom > 0.5) {
                currentZoom -= 0.1;
                updateZoom();
            }
        });
    });

    /* -------------------------------------------------------------------------- */
    /* Smooth Scrolling for anchor links                                          */
    /* -------------------------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            if (targetId) {
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    /* -------------------------------------------------------------------------- */
    /* Resume Modal Logic                                                         */
    /* -------------------------------------------------------------------------- */
    const resumeToggleBtns = document.querySelectorAll('.resume-toggle-btn');
    const resumeCloseBtns = document.querySelectorAll('.resume-close-btn');
    const resumeModal = document.getElementById('resume-modal');
    
    if (resumeModal) {
        resumeToggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                resumeModal.classList.remove('hidden');
            });
        });

        resumeCloseBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                resumeModal.classList.add('hidden');
            });
        });

        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                resumeModal.classList.add('hidden');
            }
        });
    }

    /* -------------------------------------------------------------------------- */
    /* Proof PDF Viewer Logic                                                     */
    /* -------------------------------------------------------------------------- */
    // Same shell as the resume modal, built on first open from the clicked link.
    // Without script, the link still opens the PDF.
    const buildProofModal = (pdfUrl, projectName) => {
        const icon = (size, paths) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
        const lens = '<circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line><line x1="8" x2="14" y1="11" y2="11"></line>';

        const modal = document.createElement('div');
        modal.id = 'proof-modal';
        modal.className = 'fixed inset-0 z-[1200] bg-black/90 backdrop-blur-md flex items-center justify-center p-0 md:p-4 lg:p-8 hidden';
        modal.innerHTML = `
            <div class="w-full max-w-6xl h-full md:h-auto md:max-h-[calc(100vh-2rem)] lg:max-h-[90vh] bg-surface-container md:rounded-2xl rounded-none overflow-hidden flex flex-col shadow-2xl border border-outline-variant/20">
                <div class="p-4 border-b border-outline-variant/10 flex justify-between items-center gap-2 relative">
                    <h3 class="font-bold flex items-center gap-2">
                        <span class="text-primary shrink-0">${icon(20, '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle>')}</span>
                        <span data-proof-title></span>
                    </h3>
                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" data-proof-zoom="-10" class="p-2 hover:bg-white/5 rounded-lg shrink-0" title="Zoom Out">${icon(20, lens)}</button>
                        <span data-proof-level class="text-xs font-mono w-12 text-center shrink-0"></span>
                        <button type="button" data-proof-zoom="10" class="p-2 hover:bg-white/5 rounded-lg shrink-0" title="Zoom In">${icon(20, lens + '<line x1="11" x2="11" y1="8" y2="14"></line>')}</button>
                        <button type="button" data-proof-close class="p-2 hover:bg-white/10 rounded-lg shrink-0" title="Close">${icon(28, '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>')}</button>
                    </div>
                </div>
                <div class="flex-1 overflow-auto p-4 md:p-16 bg-surface-container-lowest">
                    <div data-proof-page style="margin: 0 auto">
                        <object type="application/pdf" class="w-full bg-white shadow-2xl" style="display: block; aspect-ratio: 612 / 792">
                            <p class="p-4 text-center text-black">This browser cannot show the PDF here. <a class="text-primary" target="_blank" rel="noopener">Open the PDF</a></p>
                        </object>
                    </div>
                </div>
            </div>
        `;

        const title = `Proof Page — ${projectName}`;
        modal.querySelector('[data-proof-title]').textContent = title;
        const pdf = modal.querySelector('object');
        pdf.title = title;
        pdf.data = `${pdfUrl}#toolbar=0&navpanes=0&view=FitH`;
        pdf.querySelector('a').href = pdfUrl;

        // Zoom resizes the page instead of using a CSS transform, so a zoomed
        // page stays sharp and both of its edges can be scrolled to.
        const page = modal.querySelector('[data-proof-page]');
        const level = modal.querySelector('[data-proof-level]');
        let zoom = 100;
        const applyZoom = () => {
            page.style.width = `${zoom}%`;
            page.style.maxWidth = `${zoom * 8}px`;
            level.textContent = `${zoom}%`;
        };
        applyZoom();

        modal.querySelectorAll('[data-proof-zoom]').forEach(btn => {
            btn.addEventListener('click', () => {
                zoom = Math.min(200, Math.max(50, zoom + Number(btn.dataset.proofZoom)));
                applyZoom();
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('[data-proof-close]')) {
                modal.classList.add('hidden');
            }
        });

        (document.querySelector('#root > div') || document.body).appendChild(modal);
        return modal;
    };

    document.querySelectorAll('a[data-proof-project]').forEach(link => {
        let modal;
        link.addEventListener('click', (e) => {
            // Leave "open in new tab" clicks to the browser.
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            modal = modal || buildProofModal(link.href, link.dataset.proofProject);
            modal.classList.remove('hidden');
        });
    });
});