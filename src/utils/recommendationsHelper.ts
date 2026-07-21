import { PlanningRecommendations } from "../types";

export function generateLocalRecommendations(
  city: string,
  currentTemp: number,
  weatherCode: number
): PlanningRecommendations {
  let type = "moderate";
  if (weatherCode === 0) type = "sunny";
  else if (weatherCode >= 1 && weatherCode <= 3) type = "cloudy";
  else if (weatherCode >= 45 && weatherCode <= 48) type = "foggy";
  else if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) type = "rainy";
  else if ((weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86)) type = "snowy";
  else if (weatherCode >= 95) type = "stormy";

  const overview = `Currently in ${city}, the weather features a temperature of ${currentTemp}°C with ${
    type === "sunny" ? "clear, beautiful skies" :
    type === "cloudy" ? "mainly cloudy conditions" :
    type === "foggy" ? "thick fog and reduced visibility" :
    type === "rainy" ? "damp and rainy conditions" :
    type === "snowy" ? "wintry, snowy conditions" :
    type === "stormy" ? "turbulent thunderstorm activity" : "settled conditions"
  }. The overall vibe of the day is ${
    type === "sunny" ? "bright, energetic, and perfect for being outdoors." :
    type === "cloudy" ? "subdued and cool, comfortable for general commutes." :
    type === "foggy" ? "mysterious and slow-paced, requiring extra caution on roads." :
    type === "rainy" ? "cozy and indoor-friendly, perfect for catching up on read-lists." :
    type === "snowy" ? "magical but cold, excellent for winter enthusiasts." :
    type === "stormy" ? "intense and unstable, highly recommending indoor shelter." : "peaceful and balanced."
  }`;

  const activities: string[] = [];
  const clothing: string[] = [];
  const safety: string[] = [];

  if (type === "sunny") {
    activities.push(
      "Perfect day for an early morning or late afternoon run or park stroll.",
      "Great opportunity for outdoor lunching or a patio coffee break.",
      "Plan recreational activities like cycling or photography during golden hour."
    );
    clothing.push(
      "Lightweight, breathable fabrics like linen or cotton to stay cool.",
      "Sunglasses and a wide-brimmed hat are highly recommended.",
      "Comfortable walking shoes or sandals with sunscreen applied."
    );
    safety.push(
      "Stay hydrated: carry a reusable water bottle and sip throughout the day.",
      "Apply SPF 30+ sunscreen and reapply every 2 hours if outdoors.",
      "Seek shade during peak UV hours from 11 AM to 3 PM."
    );
  } else if (type === "cloudy") {
    activities.push(
      "Ideal for moderate outdoor hikes or neighborhood walking without the intense sun.",
      "A great afternoon to visit local cafes, galleries, or indoor botanical gardens.",
      "Take advantage of flat lighting for glare-free outdoor portraits."
    );
    clothing.push(
      "Wear comfortable layers like a light cardigan, sweater, or utility jacket.",
      "Long pants and closed-toe shoes are ideal for the brisk breeze.",
      "Keep a light windbreaker handy if there is a chill in the air."
    );
    safety.push(
      "Be prepared for temperature fluctuations throughout the afternoon.",
      "Keep skin moisturized as overcast winds can dry it out.",
      "Visibility is good, making it a great day for driving or commuting."
    );
  } else if (type === "rainy") {
    activities.push(
      "Perfect day to visit a museum, art gallery, or catch a movie indoors.",
      "Enjoy indoor hobbies like cooking a warm meal, board games, or reading.",
      "Do a light indoor gym session or home yoga flow instead of outdoor runs."
    );
    clothing.push(
      "Water-resistant or waterproof outer shell jacket with a hood.",
      "Sturdy, waterproof boots or non-slip footwear to navigate puddles.",
      "Don't forget to pack a compact wind-resistant umbrella."
    );
    safety.push(
      "Drive with caution: roads will be slick and braking distances are longer.",
      "Watch out for localized puddles or pooling water on pedestrian pathways.",
      "Keep warm and dry to protect your immune system from damp chills."
    );
  } else if (type === "snowy") {
    activities.push(
      "Enjoy classic winter sports like ice skating, sledding, or building a snowman.",
      "Perfect for cozying up with hot cocoa or reading by a warm heater.",
      "Do a local winter landscape walk to appreciate the serene snowfall."
    );
    clothing.push(
      "Thermal base layers paired with an insulated heavy winter coat.",
      "Essential winter accessories: fleece gloves, thick scarf, and a warm beanie.",
      "Insulated, waterproof boots with deep treads for walking on snow and ice."
    );
    safety.push(
      "Walk slowly and carefully to avoid slipping on hidden black ice.",
      "Protect your extremities from the biting cold wind to prevent frostbite.",
      "If driving, clear all snow off your car windows and lights before starting."
    );
  } else if (type === "stormy") {
    activities.push(
      "Stay strictly indoors: finish chores, watch movies, or work remotely.",
      "Catch up on sleep or play indoor tabletop games with family.",
      "Bake something warm to make staying inside extra comfortable."
    );
    clothing.push(
      "Stay indoors where clothing is warm, comfortable, and casual.",
      "If you must step out briefly, wear heavy-duty rain gear and tall boots.",
      "Avoid carrying umbrellas if high winds could break them; wear a hood instead."
    );
    safety.push(
      "Unplug sensitive electronic appliances in case of power surges.",
      "Stay away from windows and avoid high-ground outdoor areas during thunder.",
      "Delay non-essential travel until the thunderstorm warning has cleared."
    );
  } else {
    activities.push(
      "Great day for general errands or local grocery runs.",
      "Excellent weather for getting some fresh air with a walk.",
      "Consider outdoor chores like gardening or washing your car."
    );
    clothing.push(
      "A smart casual outfit with a light sweater or jacket option.",
      "Closed-toe sneakers or comfortable flats.",
      "Bring sunglasses just in case the sun breaks through."
    );
    safety.push(
      "Check the local hourly forecast as conditions are transitional.",
      "Keep a light layer handy in case of wind changes.",
      "Stay hydrated even in cooler, milder weather."
    );
  }

  const weeklyOutlook = "The 7-day forecast indicates shifting weather systems, so planning your outdoor activities in blocks and staying adaptable is highly recommended.";

  return {
    overview,
    activities,
    clothing,
    safety,
    weeklyOutlook
  };
}
