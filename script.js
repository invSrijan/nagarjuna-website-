// Nagarjuna Koramangala - basic JavaScript (DOM manipulation + events, as taught in Modules 6 and 7)

// 1. Mobile menu toggle
var menuButton = document.getElementById('menu-toggle');
var navList = document.getElementById('nav-list');

if (menuButton) {
  menuButton.addEventListener('click', function () {
    navList.classList.toggle('open');
  });
}

// 2. Footer year
var yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 3. Menu filter buttons
var filterButtons = document.querySelectorAll('.filter-btn');
var dishes = document.querySelectorAll('.dish');
var noItems = document.getElementById('no-items');

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener('click', function () {
    var choice = this.getAttribute('data-filter');
    var shown = 0;

    for (var j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove('active');
    }
    this.classList.add('active');

    for (var k = 0; k < dishes.length; k++) {
      if (choice === 'all' || dishes[k].getAttribute('data-type') === choice) {
        dishes[k].style.display = 'block';
        shown++;
      } else {
        dishes[k].style.display = 'none';
      }
    }

    if (noItems) {
      noItems.style.display = shown === 0 ? 'block' : 'none';
    }
  });
}

// 4. Contact form validation
var form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();
    var reason = document.getElementById('reason');
    var reasonText = reason.options[reason.selectedIndex].text;
    var valid = true;

    document.getElementById('name-error').textContent = '';
    document.getElementById('email-error').textContent = '';
    document.getElementById('message-error').textContent = '';

    if (name === '') {
      document.getElementById('name-error').textContent = 'Please enter your name.';
      valid = false;
    }

    if (email === '' || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      document.getElementById('email-error').textContent = 'Please enter a valid email address.';
      valid = false;
    }

    if (message.length < 10) {
      document.getElementById('message-error').textContent = 'Please write at least 10 characters.';
      valid = false;
    }

    var success = document.getElementById('success-msg');
    if (valid) {
      success.textContent = 'Thank you, ' + name + '! We have noted your request to "' + reasonText.toLowerCase() + '" and will reply soon.';
      success.style.display = 'block';
      form.reset();
    } else {
      success.style.display = 'none';
    }
  });
}

// 4. Hide menu headings when a filter leaves them empty
var sections = document.querySelectorAll('.menu-section');
for (var m = 0; m < filterButtons.length; m++) {
  filterButtons[m].addEventListener('click', function () {
    for (var n = 0; n < sections.length; n++) {
      var items = sections[n].querySelectorAll('.dish');
      var shown = 0;
      for (var q = 0; q < items.length; q++) {
        if (items[q].style.display !== 'none') { shown++; }
      }
      sections[n].style.display = shown > 0 ? 'block' : 'none';
    }
  });
}
