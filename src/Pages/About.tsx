const About = () => {
  return (
    <div className="container mx-auto px-6 py-12 text-center">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">About Recipe Finder</h1>
      
      <p className="text-lg text-gray-700 mb-4">
        Recipe Finder is a small project built to help users search and explore delicious recipes.  
        It allows you to find dishes, check ingredients, and follow simple cooking instructions.
      </p>

      <p className="text-lg text-gray-700 mb-4">
        This project was proudly built by <span className="font-semibold text-blue-600">Gowtham V</span>,  
        a college student passionate about technology and food.
      </p>

      <p className="text-gray-600">
        Tech Used: React, TypeScript, TailwindCSS, and JSON Server.
      </p>
    </div>
  );
};

export default About;
