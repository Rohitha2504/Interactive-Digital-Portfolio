// Navbar Smooth Scroll
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior:'smooth' });
  });
});

// About Section
document.getElementById('aboutForm').addEventListener('submit', function(e){
  e.preventDefault();
  const desc = document.getElementById('aboutDesc').value;
  document.getElementById('aboutDisplay').innerHTML = `<p>${desc}</p>`;
  this.reset();
});

// Skills Section
document.getElementById('skillsForm').addEventListener('submit', function(e){
  e.preventDefault();
  const skill = document.getElementById('skillInput').value;
  const skillDiv = document.createElement('div');
  skillDiv.classList.add('skill');
  skillDiv.textContent = skill;
  document.getElementById('skillsDisplay').appendChild(skillDiv);
  this.reset();
});

// Projects Section
document.getElementById('projectForm').addEventListener('submit', function(e){
  e.preventDefault();
  const title = document.getElementById('projectTitle').value;
  const desc = document.getElementById('projectDesc').value;
  const projectCard = document.createElement('div');
  projectCard.classList.add('project-card');
  projectCard.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
  document.getElementById('projectsDisplay').appendChild(projectCard);
  this.reset();
});

// Certificates Section
document.getElementById('certificateForm').addEventListener('submit', function(e){
  e.preventDefault();
  const certificate = document.getElementById('certificateInput').value;
  const li = document.createElement('li');
  li.textContent = certificate;
  document.getElementById('certificatesDisplay').appendChild(li);
  this.reset();
});

// Achievements Section
document.getElementById('achievementForm').addEventListener('submit', function(e){
  e.preventDefault();
  const achievement = document.getElementById('achievementInput').value;
  const li = document.createElement('li');
  li.textContent = achievement;
  document.getElementById('achievementsDisplay').appendChild(li);
  this.reset();
});

// Hobbies Section
document.getElementById('hobbiesForm').addEventListener('submit', function(e){
  e.preventDefault();
  const hobby = document.getElementById('hobbyInput').value;
  const li = document.createElement('li');
  li.textContent = hobby;
  document.getElementById('hobbiesDisplay').appendChild(li);
  this.reset();
});

// Contact Section
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const msg = document.getElementById('contactMessage').value;
  document.getElementById('contactDisplay').innerHTML = `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${msg}</p>`;
  this.reset();
});
