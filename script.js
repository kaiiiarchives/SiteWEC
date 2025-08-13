const cars = [
    {
      name: "Ferrari 499P",
      image: "Imagens/Ferrari499p/FerrariFrente.png",
      gradient: "linear-gradient(to right, red, darkred)",
      description: "Protótipo da Ferrari usado no WEC, classe Hypercar.",
      specs: ["Motor V6 Biturbo", "Tração integral", "Sistema híbrido"]
    },
    {
      name: "Toyota GR010",
      image: "Imagens/ToyotaGR010/ToyotaGR010Frente.png",
      gradient: "linear-gradient(to right, gray, black)",
      description: "Carro híbrido da Toyota campeão do WEC.",
      specs: ["Motor V6 Turbo", "Tração integral", "Sistema híbrido avançado"]
    },
    {
      name: "Porsche 963",
      image: "Imagens/Porsche963/PorscheFrente.png",
      gradient: "linear-gradient(to right, black, gray)",
      description: "Protótipo da Porsche na classe Hypercar.",
      specs: ["Motor V8 Biturbo", "Design aerodinâmico", "Eficiência alemã"]
    }
  ];
  
  let currentIndex = 0;
  
  function updateCarDisplay() {
    const car = cars[currentIndex];
    
    document.getElementById("car-image").src = car.image;
    document.getElementById("car-name").textContent = car.name;
  
    // Atualiza descrição
    const descriptionEl = document.querySelector(".description p");
    descriptionEl.textContent = car.description;
  
    // Atualiza especificações
    const specsList = document.querySelector(".specs ul");
    specsList.innerHTML = "";
    car.specs.forEach(spec => {
      const li = document.createElement("li");
      li.textContent = spec;
      specsList.appendChild(li);
    });
  
    // Atualiza gradiente
    const imageContainer = document.querySelector(".car-image-container");
    imageContainer.style.background = car.gradient;
  
    // Atualiza os indicadores (bolinhas)
    const dots = document.getElementById("dots-container");
    dots.innerHTML = "";
    cars.forEach((_, i) => {
      const dot = document.createElement("span");
      if (i === currentIndex) dot.classList.add("active");
      dots.appendChild(dot);
    });
  }
  
  function nextCar() {
    currentIndex = (currentIndex + 1) % cars.length;
    updateCarDisplay();
  }
  
  function previousCar() {
    currentIndex = (currentIndex - 1 + cars.length) % cars.length;
    updateCarDisplay();
  }
  
  window.onload = updateCarDisplay;
  