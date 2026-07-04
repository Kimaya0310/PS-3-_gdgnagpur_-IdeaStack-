export const currentFarmer = {
  id: "farmer-001",
  name: "Asha Patil",
  headline: "Organic vegetable farmer | Drip irrigation practitioner",
  village: "Rahuri",
  state: "Maharashtra",
  crops: ["Tomato", "Onion", "Pomegranate"],
  experience: "12 years",
  languages: ["Marathi", "Hindi", "English"],
  profilePhoto: "https://images.unsplash.com/photo-1520052205864-92d242b3a76b?auto=format&fit=crop&w=240&q=80",
  coverPhoto: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
  summary: "Asha grows high-value vegetables with water-efficient practices and mentors nearby farmers on soil health, market timing, and post-harvest handling.",
  connections: 428,
  profileViews: 132
};

export const posts = [
  {
    id: "post-001",
    author: currentFarmer,
    timestamp: "2026-07-04T08:10:00+05:30",
    content: "Shifted one tomato plot to mulching and drip scheduling this season. Early results show better moisture retention and fewer weeds after the first three weeks.",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1000&q=80",
    tags: ["#TomatoFarming", "#DripIrrigation", "#SoilHealth"],
    likes: 86,
    comments: [
      { id: "c1", author: "Ramesh Yadav", text: "What spacing are you using for the crop rows?" },
      { id: "c2", author: "Meena Gurung", text: "This is useful for our summer plot too." }
    ],
    shares: 12
  },
  {
    id: "post-002",
    author: {
      id: "farmer-002",
      name: "Ramesh Yadav",
      headline: "Wheat and mustard grower",
      village: "Karnal",
      state: "Haryana",
      profilePhoto: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=240&q=80"
    },
    timestamp: "2026-07-03T18:30:00+05:30",
    content: "Tested a new seed treatment batch with our FPO. Germination has been consistent across trial beds, and we are documenting the field notes for members.",
    image: "",
    tags: ["#FPO", "#SeedTreatment", "#Wheat"],
    likes: 64,
    comments: [{ id: "c3", author: "Asha Patil", text: "Please share the observation format." }],
    shares: 8
  }
];

export const suggestedConnections = [
  {
    id: "farmer-003",
    name: "Meena Gurung",
    headline: "Tea grower | Community trainer",
    location: "Darjeeling, West Bengal",
    crops: ["Tea", "Ginger"],
    matchReason: "Similar interest in organic certification",
    profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80"
  },
  {
    id: "farmer-004",
    name: "Harjit Singh",
    headline: "Progressive paddy farmer",
    location: "Ludhiana, Punjab",
    crops: ["Paddy", "Wheat"],
    matchReason: "Works with water-saving practices",
    profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80"
  },
  {
    id: "farmer-005",
    name: "Savita Rao",
    headline: "Millet entrepreneur and farmer",
    location: "Tumakuru, Karnataka",
    crops: ["Ragi", "Groundnut"],
    matchReason: "Strong local market network",
    profilePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80"
  }
];

export const assistantMessages = [
  { id: "m1", sender: "assistant", text: "Namaste Asha. Ask me about crops, pests, weather planning, soil health, or government schemes." },
  { id: "m2", sender: "user", text: "How can I reduce flower drop in tomatoes during humid weather?" },
  { id: "m3", sender: "assistant", text: "Check drainage first, avoid excess nitrogen, improve airflow with pruning, and monitor for thrips or fungal stress. Keep irrigation consistent and consider calcium-boron only after confirming deficiency symptoms." }
];

export const aiPrompts = [
  "Improve my crop update post",
  "Suggest schemes for drip irrigation",
  "Translate this advisory to Marathi",
  "Create a professional farmer summary"
];

export const notifications = [
  "3 farmers viewed your profile",
  "New comment on your tomato update",
  "2 connection suggestions near Maharashtra"
];
