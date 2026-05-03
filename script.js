let nutrientChart;
let yieldChart;
let scoreChart;

function predictCrop(){

  const crop =
  document.getElementById("crop").value;

  const area =
  parseFloat(document.getElementById("area").value);

  const spacing =
  parseFloat(document.getElementById("spacing").value);

  const soil =
  document.getElementById("soil").value;

  const nitrogen =
  parseFloat(document.getElementById("nitrogen").value);

  const phosphorus =
  parseFloat(document.getElementById("phosphorus").value);

  const potassium =
  parseFloat(document.getElementById("potassium").value);

  const temperature =
  parseFloat(document.getElementById("temperature").value);

  const humidity =
  parseFloat(document.getElementById("humidity").value);

  const rainfall =
  parseFloat(document.getElementById("rainfall").value);

  const ph =
  parseFloat(document.getElementById("ph").value);

  // Validation

  if(
    !crop ||
    !area ||
    !spacing ||
    !soil ||
    !nitrogen ||
    !phosphorus ||
    !potassium ||
    !temperature ||
    !humidity ||
    !rainfall ||
    !ph
  ){
    alert("Please fill all fields.");
    return;
  }

  // Base Yield

  let baseYield = 0;

  switch(crop){

    case "Rice":
      baseYield = 4.5;
      break;

    case "Wheat":
      baseYield = 3.2;
      break;

    case "Maize":
      baseYield = 5.1;
      break;

    case "Cotton":
      baseYield = 2.4;
      break;

    case "Sugarcane":
      baseYield = 8.5;
      break;

    case "Barley":
      baseYield = 2.8;
      break;

    case "Potato":
      baseYield = 6.2;
      break;
  }

  // AI-like Logic

  let nutrientFactor =
  (nitrogen + phosphorus + potassium) / 300;

  let weatherFactor =
  (temperature + humidity + rainfall/10) / 100;

  let spacingFactor =
  spacing / 50;

  let predictedYield =
  (
    baseYield *
    area *
    nutrientFactor *
    weatherFactor *
    spacingFactor
  ).toFixed(2);

  // Recommended Crop

  let recommendedCrop = crop;

  if(humidity > 75 && rainfall > 200){
    recommendedCrop = "Rice";
  }

  else if(
    soil === "Sandy Soil" &&
    temperature > 30
  ){
    recommendedCrop = "Cotton";
  }

  else if(
    soil === "Loamy Soil" &&
    temperature < 28
  ){
    recommendedCrop = "Wheat";
  }

  // Fertilizer

  let fertilizer =
  "Balanced NPK Fertilizer";

  if(nitrogen < 50){
    fertilizer = "Urea";
  }

  else if(phosphorus < 50){
    fertilizer = "DAP";
  }

  else if(potassium < 50){
    fertilizer = "Potash";
  }

  // Soil Analysis

  let soilAnalysis = "";

  if(ph < 6){
    soilAnalysis =
    "Acidic soil detected. Add lime treatment.";
  }

  else if(ph > 7.5){
    soilAnalysis =
    "Alkaline soil detected. Add organic matter.";
  }

  else{
    soilAnalysis =
    "Healthy fertile soil condition.";
  }

  // Weather Analysis

  let weatherAnalysis = "";

  if(rainfall < 50){
    weatherAnalysis =
    "Low rainfall condition detected.";
  }

  else if(temperature > 35){
    weatherAnalysis =
    "High temperature stress detected.";
  }

  else{
    weatherAnalysis =
    "Weather conditions are favorable.";
  }

  // Suitability Score

  let score = 50;

  if(soil === "Loamy Soil"){
    score += 15;
  }

  if(humidity > 60){
    score += 10;
  }

  if(rainfall > 100){
    score += 10;
  }

  if(ph >= 6 && ph <= 7.5){
    score += 15;
  }

  if(score > 100){
    score = 100;
  }

  // Water Requirement

  let waterRequirement =
  rainfall < 80
  ? "High irrigation required."
  : "Normal irrigation sufficient.";

  // Risk Analysis

  let risk = "";

  if(
    rainfall < 50 &&
    temperature > 35
  ){
    risk =
    "High drought risk.";
  }

  else{
    risk =
    "Low farming risk.";
  }

  // Recommendation

  let recommendation =
  "Use proper irrigation, crop rotation, and balanced fertilizers for better yield.";

  // OUTPUTS

  document.getElementById(
    "yieldResult"
  ).innerHTML =
  predictedYield + " tons";

  document.getElementById(
    "cropResult"
  ).innerHTML =
  recommendedCrop;

  document.getElementById(
    "fertilizerResult"
  ).innerHTML =
  fertilizer;

  document.getElementById(
    "soilResult"
  ).innerHTML =
  soilAnalysis;

  document.getElementById(
    "weatherResult"
  ).innerHTML =
  weatherAnalysis;

  document.getElementById(
    "scoreResult"
  ).innerHTML =
  score + "% Suitable";

  document.getElementById(
    "waterResult"
  ).innerHTML =
  waterRequirement;

  document.getElementById(
    "riskResult"
  ).innerHTML =
  risk;

  document.getElementById(
    "recommendationResult"
  ).innerHTML =
  recommendation;

  createCharts(
    nitrogen,
    phosphorus,
    potassium,
    predictedYield,
    score
  );
}

function createCharts(
  nitrogen,
  phosphorus,
  potassium,
  predictedYield,
  score
){

  // Destroy Previous Charts

  if(nutrientChart){
    nutrientChart.destroy();
  }

  if(yieldChart){
    yieldChart.destroy();
  }

  if(scoreChart){
    scoreChart.destroy();
  }

  // Nutrient Chart

  nutrientChart =
  new Chart(
    document.getElementById(
      "nutrientChart"
    ),
    {
      type:'bar',

      data:{
        labels:[
          'Nitrogen',
          'Phosphorus',
          'Potassium'
        ],

        datasets:[{
          label:'Soil Nutrients',

          data:[
            nitrogen,
            phosphorus,
            potassium
          ],

          backgroundColor:[
            '#43a047',
            '#1e88e5',
            '#fb8c00'
          ]
        }]
      }
    }
  );

  // Yield Chart

  yieldChart =
  new Chart(
    document.getElementById(
      "yieldChart"
    ),
    {
      type:'line',

      data:{
        labels:['Estimated Yield'],

        datasets:[{
          label:'Yield (tons)',

          data:[predictedYield],

          borderColor:'#2e7d32',

          tension:0.4,

          fill:false
        }]
      }
    }
  );

  // Score Chart

  scoreChart =
  new Chart(
    document.getElementById(
      "scoreChart"
    ),
    {
      type:'doughnut',

      data:{
        labels:[
          'Suitable',
          'Remaining'
        ],

        datasets:[{
          data:[
            score,
            100-score
          ],

          backgroundColor:[
            '#43a047',
            '#dcdcdc'
          ]
        }]
      }
    }
  );
}