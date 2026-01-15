// ============================================
// @travel - Interactive Travel Website
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollEffects();
    initDestinationFilters();
    initBookingWizard();
    initPaymentForm();
    initContactForm();
    initDatePickers();
    initPriceCalculator();
});

// ============================================
// Navigation
// ============================================

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');

            // Update active link
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// Scroll Effects
// ============================================

function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.destination-card, .cruise-card, .contact-card, .stat').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// Destination Filters
// ============================================

function initDestinationFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.destination-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            // Filter cards
            cards.forEach(card => {
                if (filter === 'all' || card.dataset.region === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// ============================================
// Booking Wizard
// ============================================

let currentStep = 1;
let bookingData = {
    destination: '',
    basePrice: 0,
    tripType: 'adventure',
    departureDate: '',
    returnDate: '',
    adults: 2,
    children: 0,
    includeFlight: true,
    airline: 'any',
    flightClass: 'economy',
    includeHotel: true,
    hotelRating: 4,
    roomType: 'standard'
};

function initBookingWizard() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const departureInput = document.getElementById('departure-date');
    const returnInput = document.getElementById('return-date');

    if (departureInput) {
        departureInput.min = today;
        departureInput.addEventListener('change', function() {
            returnInput.min = this.value;
            updateBookingData();
        });
    }

    if (returnInput) {
        returnInput.addEventListener('change', updateBookingData);
    }

    // Listen for form changes
    document.querySelectorAll('#destination-select, #adults, #children, #airline, #room-type').forEach(el => {
        el.addEventListener('change', updateBookingData);
    });

    document.querySelectorAll('input[name="tripType"], input[name="flightClass"], input[name="hotelRating"]').forEach(el => {
        el.addEventListener('change', updateBookingData);
    });

    document.querySelectorAll('#include-flight, #include-hotel').forEach(el => {
        el.addEventListener('change', function() {
            updateBookingData();
            toggleOptions();
        });
    });
}

function toggleOptions() {
    const flightOptions = document.querySelector('.flight-options');
    const hotelOptions = document.querySelector('.hotel-options');
    const includeFlight = document.getElementById('include-flight').checked;
    const includeHotel = document.getElementById('include-hotel').checked;

    if (flightOptions) {
        flightOptions.style.opacity = includeFlight ? '1' : '0.5';
        flightOptions.style.pointerEvents = includeFlight ? 'auto' : 'none';
    }

    if (hotelOptions) {
        hotelOptions.style.opacity = includeHotel ? '1' : '0.5';
        hotelOptions.style.pointerEvents = includeHotel ? 'auto' : 'none';
    }
}

function updateBookingData() {
    const destinationSelect = document.getElementById('destination-select');

    if (destinationSelect && destinationSelect.value) {
        bookingData.destination = destinationSelect.value;
        bookingData.basePrice = parseInt(destinationSelect.options[destinationSelect.selectedIndex].dataset.price) || 0;
    }

    const tripTypeInput = document.querySelector('input[name="tripType"]:checked');
    if (tripTypeInput) bookingData.tripType = tripTypeInput.value;

    const departureDate = document.getElementById('departure-date');
    const returnDate = document.getElementById('return-date');
    if (departureDate) bookingData.departureDate = departureDate.value;
    if (returnDate) bookingData.returnDate = returnDate.value;

    const adults = document.getElementById('adults');
    const children = document.getElementById('children');
    if (adults) bookingData.adults = parseInt(adults.value);
    if (children) bookingData.children = parseInt(children.value);

    const includeFlight = document.getElementById('include-flight');
    const includeHotel = document.getElementById('include-hotel');
    if (includeFlight) bookingData.includeFlight = includeFlight.checked;
    if (includeHotel) bookingData.includeHotel = includeHotel.checked;

    const airline = document.getElementById('airline');
    if (airline) bookingData.airline = airline.value;

    const flightClass = document.querySelector('input[name="flightClass"]:checked');
    if (flightClass) bookingData.flightClass = flightClass.value;

    const hotelRating = document.querySelector('input[name="hotelRating"]:checked');
    if (hotelRating) bookingData.hotelRating = parseInt(hotelRating.value);

    const roomType = document.getElementById('room-type');
    if (roomType) bookingData.roomType = roomType.value;

    calculatePrice();
}

function initPriceCalculator() {
    calculatePrice();
}

function calculatePrice() {
    let basePrice = bookingData.basePrice;
    let flightPrice = 0;
    let hotelPrice = 0;
    let nights = 0;

    // Calculate number of nights
    if (bookingData.departureDate && bookingData.returnDate) {
        const departure = new Date(bookingData.departureDate);
        const returnD = new Date(bookingData.returnDate);
        nights = Math.ceil((returnD - departure) / (1000 * 60 * 60 * 24));
    }

    // Calculate flight price
    if (bookingData.includeFlight) {
        const travelers = bookingData.adults + bookingData.children * 0.75;
        let baseFlightCost = 500 * travelers;

        // Airline premium
        const airlinePremiums = {
            'any': 0, 'delta': 0, 'united': 50, 'american': 50,
            'emirates': 200, 'qatar': 200, 'lufthansa': 100,
            'british': 100, 'singapore': 150, 'ana': 150, 'airfrance': 100
        };
        baseFlightCost += (airlinePremiums[bookingData.airline] || 0) * travelers;

        // Class premium
        const classPremiums = {
            'economy': 0, 'premium': 400, 'business': 1500, 'first': 3000
        };
        baseFlightCost += (classPremiums[bookingData.flightClass] || 0) * travelers;

        flightPrice = baseFlightCost;
    }

    // Calculate hotel price
    if (bookingData.includeHotel && nights > 0) {
        const rooms = Math.ceil((bookingData.adults + bookingData.children) / 2);
        let baseHotelCost = 100 * nights * rooms;

        // Rating premium per night
        const ratingPremiums = { 3: 0, 4: 50, 5: 150 };
        baseHotelCost += (ratingPremiums[bookingData.hotelRating] || 0) * nights * rooms;

        // Room type premium per night
        const roomPremiums = {
            'standard': 0, 'deluxe': 30, 'suite': 80, 'villa': 150
        };
        baseHotelCost += (roomPremiums[bookingData.roomType] || 0) * nights * rooms;

        hotelPrice = baseHotelCost;
    }

    // Update price display
    const basePriceEl = document.getElementById('base-price');
    const flightPriceEl = document.getElementById('flight-price');
    const hotelPriceEl = document.getElementById('hotel-price');
    const totalPriceEl = document.getElementById('total-price');
    const flightCostLine = document.getElementById('flight-cost-line');
    const hotelCostLine = document.getElementById('hotel-cost-line');

    const totalTravelers = bookingData.adults + bookingData.children;
    const totalBase = basePrice * totalTravelers;

    if (basePriceEl) basePriceEl.textContent = '$' + totalBase.toLocaleString();
    if (flightPriceEl) flightPriceEl.textContent = '$' + flightPrice.toLocaleString();
    if (hotelPriceEl) hotelPriceEl.textContent = '$' + hotelPrice.toLocaleString();
    if (totalPriceEl) totalPriceEl.textContent = '$' + (totalBase + flightPrice + hotelPrice).toLocaleString();

    if (flightCostLine) flightCostLine.style.display = bookingData.includeFlight ? 'flex' : 'none';
    if (hotelCostLine) hotelCostLine.style.display = bookingData.includeHotel ? 'flex' : 'none';

    return totalBase + flightPrice + hotelPrice;
}

function nextStep(current) {
    // Validate current step
    if (!validateStep(current)) return;

    const currentContent = document.querySelector(`.wizard-content.step-${current}`);
    const nextContent = document.querySelector(`.wizard-content.step-${current + 1}`);
    const currentStepIndicator = document.querySelector(`.step[data-step="${current}"]`);
    const nextStepIndicator = document.querySelector(`.step[data-step="${current + 1}"]`);

    if (currentContent && nextContent) {
        currentContent.classList.remove('active');
        nextContent.classList.add('active');
        currentStepIndicator.classList.remove('active');
        currentStepIndicator.classList.add('completed');
        nextStepIndicator.classList.add('active');
        currentStep = current + 1;

        // Update summary on payment step
        if (currentStep === 4) {
            updatePaymentSummary();
        }
    }
}

function prevStep(current) {
    const currentContent = document.querySelector(`.wizard-content.step-${current}`);
    const prevContent = document.querySelector(`.wizard-content.step-${current - 1}`);
    const currentStepIndicator = document.querySelector(`.step[data-step="${current}"]`);
    const prevStepIndicator = document.querySelector(`.step[data-step="${current - 1}"]`);

    if (currentContent && prevContent) {
        currentContent.classList.remove('active');
        prevContent.classList.add('active');
        currentStepIndicator.classList.remove('active');
        prevStepIndicator.classList.remove('completed');
        prevStepIndicator.classList.add('active');
        currentStep = current - 1;
    }
}

function validateStep(step) {
    if (step === 1) {
        if (!bookingData.destination) {
            alert('Please select a destination');
            return false;
        }
    }
    if (step === 2) {
        if (!bookingData.departureDate || !bookingData.returnDate) {
            alert('Please select your travel dates');
            return false;
        }
        if (new Date(bookingData.returnDate) <= new Date(bookingData.departureDate)) {
            alert('Return date must be after departure date');
            return false;
        }
    }
    return true;
}

function updatePaymentSummary() {
    const destination = document.getElementById('summary-destination');
    const dates = document.getElementById('summary-dates');
    const travelers = document.getElementById('summary-travelers');
    const tripType = document.getElementById('summary-trip-type');
    const total = document.getElementById('summary-total');

    if (destination) destination.textContent = bookingData.destination;
    if (dates) {
        const depDate = new Date(bookingData.departureDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const retDate = new Date(bookingData.returnDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        dates.textContent = `${depDate} - ${retDate}`;
    }
    if (travelers) {
        let text = `${bookingData.adults} Adult${bookingData.adults > 1 ? 's' : ''}`;
        if (bookingData.children > 0) {
            text += `, ${bookingData.children} Child${bookingData.children > 1 ? 'ren' : ''}`;
        }
        travelers.textContent = text;
    }
    if (tripType) {
        tripType.textContent = bookingData.tripType.charAt(0).toUpperCase() + bookingData.tripType.slice(1);
    }
    if (total) {
        total.textContent = '$' + calculatePrice().toLocaleString();
    }
}

// ============================================
// Date Pickers
// ============================================

function initDatePickers() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const departureInput = document.getElementById('departure-date');
    const returnInput = document.getElementById('return-date');

    if (departureInput) {
        departureInput.min = today.toISOString().split('T')[0];
    }
}

// ============================================
// Payment Form
// ============================================

function initPaymentForm() {
    const form = document.getElementById('payment-form');
    const cardNumber = document.getElementById('card-number');
    const cardExpiry = document.getElementById('card-expiry');
    const cardCvv = document.getElementById('card-cvv');
    const phone = document.getElementById('phone');

    // Format card number with spaces
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
            let formatted = '';
            for (let i = 0; i < value.length && i < 16; i++) {
                if (i > 0 && i % 4 === 0) formatted += ' ';
                formatted += value[i];
            }
            e.target.value = formatted;
        });
    }

    // Format expiry date
    if (cardExpiry) {
        cardExpiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    // CVV - numbers only
    if (cardCvv) {
        cardCvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }

    // Format phone number
    if (phone) {
        phone.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            let formatted = '';
            if (value.length > 0) formatted = '(' + value.substring(0, 3);
            if (value.length >= 3) formatted += ') ' + value.substring(3, 6);
            if (value.length >= 6) formatted += '-' + value.substring(6, 10);
            e.target.value = formatted;
        });
    }

    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate form
            if (!validatePaymentForm()) return;

            // Show success modal
            document.getElementById('success-modal').classList.add('active');
        });
    }
}

function validatePaymentForm() {
    const cardName = document.getElementById('card-name').value.trim();
    const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
    const cardExpiry = document.getElementById('card-expiry').value;
    const cardCvv = document.getElementById('card-cvv').value;
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!cardName) {
        alert('Please enter the cardholder name');
        return false;
    }

    if (cardNumber.length < 16) {
        alert('Please enter a valid card number');
        return false;
    }

    if (!cardExpiry.match(/^\d{2}\/\d{2}$/)) {
        alert('Please enter a valid expiry date (MM/YY)');
        return false;
    }

    if (cardCvv.length < 3) {
        alert('Please enter a valid CVV');
        return false;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        alert('Please enter a valid email address');
        return false;
    }

    if (phone.length < 14) {
        alert('Please enter a valid phone number');
        return false;
    }

    return true;
}

// ============================================
// Contact Form
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! Maya will get back to you within 24 hours.');
            form.reset();
        });
    }
}

// ============================================
// Modal Functions
// ============================================

let selectedDestination = '';
let selectedPrice = 0;

function openBooking(country, price) {
    selectedDestination = country;
    selectedPrice = price;

    const modal = document.getElementById('booking-modal');
    const destText = document.getElementById('modal-destination');
    const priceText = document.getElementById('modal-price');

    if (destText) destText.innerHTML = `<strong>Destination:</strong> ${country}`;
    if (priceText) priceText.innerHTML = `<strong>Starting from:</strong> $${price.toLocaleString()} per person`;

    modal.classList.add('active');
}

function openCruiseBooking(cruiseName, price) {
    selectedDestination = cruiseName;
    selectedPrice = price;

    const modal = document.getElementById('booking-modal');
    const destText = document.getElementById('modal-destination');
    const priceText = document.getElementById('modal-price');

    if (destText) destText.innerHTML = `<strong>Cruise:</strong> ${cruiseName}`;
    if (priceText) priceText.innerHTML = `<strong>Starting from:</strong> $${price.toLocaleString()} per person`;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('booking-modal').classList.remove('active');
}

function closeSuccessModal() {
    document.getElementById('success-modal').classList.remove('active');
    // Reset wizard
    currentStep = 1;
    document.querySelectorAll('.wizard-content').forEach(el => el.classList.remove('active'));
    document.querySelector('.wizard-content.step-1').classList.add('active');
    document.querySelectorAll('.step').forEach(el => {
        el.classList.remove('active', 'completed');
    });
    document.querySelector('.step[data-step="1"]').classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToBooking() {
    closeModal();

    // Set the destination in the booking form
    const select = document.getElementById('destination-select');
    if (select) {
        for (let option of select.options) {
            if (option.value === selectedDestination) {
                option.selected = true;
                break;
            }
        }
    }

    // Update booking data
    bookingData.destination = selectedDestination;
    bookingData.basePrice = selectedPrice;
    calculatePrice();

    // Scroll to booking section
    document.getElementById('bookings').scrollIntoView({ behavior: 'smooth' });
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    const bookingModal = document.getElementById('booking-modal');
    const successModal = document.getElementById('success-modal');

    if (e.target === bookingModal) {
        closeModal();
    }
    if (e.target === successModal) {
        closeSuccessModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        closeSuccessModal();
    }
});

// Newsletter Signup Form Handler
document.getElementById('signup-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const messageEl = document.getElementById('signup-message');
    const submitBtn = this.querySelector('button[type="submit"]');

    // Disable button while processing
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing up...';
    messageEl.textContent = '';
    messageEl.className = 'signup-message';

    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email })
        });

        const data = await response.json();

        if (response.ok) {
            messageEl.textContent = 'Thanks for signing up!';
            messageEl.classList.add('success');
            this.reset();
        } else {
            messageEl.textContent = data.error || 'Something went wrong';
            messageEl.classList.add('error');
        }
    } catch (error) {
        messageEl.textContent = 'Could not connect to server';
        messageEl.classList.add('error');
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Sign Up';
});
