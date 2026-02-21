"use client";

export default function InstagramShowcase() {
  const reels = [
    "https://www.instagram.com/reel/DO6Uz3-En1U/embed",
    "https://www.instagram.com/reel/DNr58CJYhnn/embed",
      "https://www.instagram.com/reel/DND7DqdPuhS/embed",
    
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#f7f6f3]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light mb-14">
          Real Projects. Real Homes.
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {reels.map((url, i) => (
            <div key={i} className="aspect-[9/16] w-full">
              <iframe
                src={url}
                className="w-full h-full rounded-lg"
                allowTransparency
                allow="encrypted-media"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}