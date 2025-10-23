/* script.js (COMPLETE) */

document.addEventListener('DOMContentLoaded', () => {

    // --- Global Navbar AI Chat Handler (NEW: Runs on all pages) ---
    const navChatLink = document.getElementById('navbar-ai-chat');
    if (navChatLink) {
        navChatLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Provides a global alert since the full chat UI is only on the Home page (index.html)
            alert("AI Chat Activated!\n\nFor a full demo, please visit the Home page.\n\nAsk me about price forecasts, disease remedies, or irrigation status!");
        });
    }

    // --- Dynamic Data Loader for Precision Monitoring Page (Runs on precision.html) ---
    if (document.getElementById('soilMoisture')) {
        
        const updatePrecisionData = () => {
            // Generate mock data
            const moisture = (75 + Math.floor(Math.random() * 10)) + '%';
            const temp = (28 + Math.floor(Math.random() * 3)) + '°C';
            const ph = (6.0 + Math.random() * 0.5).toFixed(1);

            // Update the HTML elements
            document.getElementById('soilMoisture').textContent = moisture;
            document.getElementById('soilTemp').textContent = temp;
            document.getElementById('soilPH').textContent = ph;

            // Dynamic irrigation status logic
            const statusElement = document.getElementById('irrigationStatus');
            if (parseInt(moisture) < 78) {
                statusElement.textContent = 'Automated Irrigation ON (Moisture Low)';
                statusElement.style.backgroundColor = '#c0392b'; /* Red for Alert */
            } else {
                statusElement.textContent = 'Optimal. Irrigation OFF';
                statusElement.style.backgroundColor = 'var(--secondary-green)';
            }
        };

        // Run immediately and then every 3 seconds to simulate live data
        updatePrecisionData();
        setInterval(updatePrecisionData, 3000);
    }
    
    // --- Mock Dynamic Data Loader for Market Advisory Page (Runs on market-advisory.html) ---
    if (document.getElementById('marketPrediction')) {
        // Generate mock data for market/yield
        const cropPrice = (40 + Math.random() * 15).toFixed(2);
        const yieldForecast = (2.5 + Math.random() * 0.5).toFixed(2);
        
        document.getElementById('marketPrediction').textContent = '₹' + cropPrice + '/kg';
        document.getElementById('yieldForecast').textContent = yieldForecast + ' Tonnes';
    }

    // --- Form Submission Handler for AI Crop Doctor Page (health-detection.html) ---
    const aiDoctorForm = document.getElementById('aiDoctorUploadForm');
    if (aiDoctorForm) {
        aiDoctorForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop the page from reloading
            
            const messageElement = document.getElementById('submissionMessage');
            const fileInput = document.getElementById('cropImage');
            
            if (fileInput.files.length > 0) {
                // 1. Display the initial 'Submitted' message
                messageElement.textContent = "Image Submitted! Analyzing...";
                messageElement.style.display = 'block';
                messageElement.style.color = 'var(--primary-green)';

                // Optionally, clear the form after submission
                aiDoctorForm.reset();
                
                // 2. Hide the message after a few seconds (simulating AI analysis time)
                setTimeout(() => {
                    messageElement.textContent = "Analysis Complete: Early Blight Detected! Treatment added to Agri-Shopping.";
                    messageElement.style.color = '#c0392b'; // Use a warning/alert color (red)
                }, 3000); 

                // 3. Reset the message after a longer period
                setTimeout(() => {
                    messageElement.style.display = 'none';
                }, 8000); 

            } else {
                messageElement.textContent = "Please select an image to submit.";
                messageElement.style.display = 'block';
            }
        });
    }

    // --- Shopping Cart Button Handlers (shopping.html) ---
    const setupShoppingButtons = () => {
        const messageArea = document.getElementById('shoppingMessage');

        if (!messageArea) return; // Only run on shopping.html

        const displayMessage = (msg, color = 'var(--primary-green)') => {
            messageArea.textContent = msg;
            messageArea.style.color = 'white'; // Text color white for contrast
            messageArea.style.backgroundColor = color;
            messageArea.style.display = 'block';
            
            // Auto-hide message after 3 seconds
            setTimeout(() => {
                messageArea.style.display = 'none';
            }, 3000);
        };

        // Helper to check if element exists before adding listener
        const addShoppingListener = (id, handler) => {
            document.getElementById(id)?.addEventListener('click', handler);
        }

        // Fungicide Buttons
        addShoppingListener('cart-fungicide', () => {
            displayMessage('Fungicide added to cart! (1 unit)', 'red');
        });

        addShoppingListener('buy-fungicide', () => {
            displayMessage('Redirecting to Checkout... Thank you for your urgent order!', '#9d0000');
        });

        // NPK Booster Buttons
        addShoppingListener('cart-npk', () => {
            displayMessage('NPK Booster added to cart! (1 bag)', 'var(--primary-green)');
        });

        addShoppingListener('view-npk', () => {
            displayMessage('View Details: Opening composition sheet...', 'blue');
        });
        
        // Certified Seeds Buttons
        addShoppingListener('cart-seeds', () => {
            displayMessage('Certified Seeds added to cart! (5kg bag)', 'var(--primary-green)');
        });
        
        addShoppingListener('view-seeds', () => {
            displayMessage('View Details: Opening high-yield PDF...', 'var(--secondary-green)');
        });
    };

    // Initialize the shopping button handlers
    setupShoppingButtons();


    // --- AI Chatbot Logic (index.html) ---
    const chatOutput = document.getElementById('chat-output');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const micButton = document.getElementById('mic-button');

    if (chatOutput && userInput) {
        // Function to append a message to the chat
        const appendMessage = (sender, message, isBot = true) => {
            const messageDiv = document.createElement('div');
            messageDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
            messageDiv.style.marginBottom = '8px';
            if (!isBot) {
                messageDiv.style.textAlign = 'right';
                messageDiv.style.color = '#66bb6a'; // Secondary green for user text
            }
            chatOutput.appendChild(messageDiv);
            chatOutput.scrollTop = chatOutput.scrollHeight; // Scroll to bottom
        };

        // Simulated Bot Response Logic
        const getBotResponse = (input) => {
            const lowerInput = input.toLowerCase();
            
            if (lowerInput.includes('moisture') || lowerInput.includes('water')) {
                return "Based on your latest sensor data, the soil moisture is 75%. Automated irrigation is currently OFF (mock status).";
            }
            if (lowerInput.includes('disease') || lowerInput.includes('problem')) {
                return "Please upload an image to the Crop Health AI page for instant diagnosis and product recommendations.";
            }
            if (lowerInput.includes('price') || lowerInput.includes('market')) {
                return "The predicted market price for your crop is ₹52.45/kg next week. Check the Market Advisory page for details.";
            }
            if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('namaste')) {
                return "Hello! I am your Smart Farming Assistant. How can I assist with your farming queries today?";
            }
            if (lowerInput.includes('regional') || lowerInput.includes('hindi') || lowerInput.includes('language')) {
                 return "I am designed to support multiple regional languages, including Hindi and Telugu, to make farming assistance easy for you.";
            }
            return "I am unable to access that specific real-time data right now. Please navigate to the feature page (e.g., Precision Monitoring) or ask about a core feature (like 'disease' or 'price').";
        };

        // Send Button Handler
        sendButton?.addEventListener('click', () => {
            const message = userInput.value.trim();
            if (message) {
                appendMessage('You', message, false);
                userInput.value = '';
                
                // Simulate delay for bot response
                setTimeout(() => {
                    const response = getBotResponse(message);
                    appendMessage('AgriBot', response);
                }, 1000);
            }
        });

        // Mic Button Handler (Simulated Voice Input/Regional Language)
        micButton?.addEventListener('click', () => {
            micButton.style.backgroundColor = 'yellow';
            micButton.style.color = 'black';
            
            // Simulate transcription from a regional language
            appendMessage('You', 'Voice input captured in *Regional Language* (Mock: "What is the market price?")', false);
            
            // Simulate speech recognition and translation
            setTimeout(() => {
                micButton.style.backgroundColor = '#ff5722';
                micButton.style.color = 'white';
                const response = getBotResponse("What is the market price?");
                appendMessage('AgriBot', response);
            }, 3000);
        });

        // Allow 'Enter' key to send message
        userInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendButton.click();
            }
        });
    }
});