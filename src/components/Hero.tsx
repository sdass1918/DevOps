const Hero = () => {
  return (
    <div className="mt-9">
      <h2 className="text-center text-3xl underline font-bold">
        Welcome to My App
      </h2>
      <div className="flex justify-center mt-3">
        <iframe
          className="w-full max-w-xl aspect-video"
          title="YouTube video player"
          allow="autoplay; encrypted-media"
          allowFullScreen
          src="https://www.youtube.com/embed/gViEtIJ1DCw?autoplay=1&mute=1&loop=1&playlist=gViEtIJ1DCw"
        ></iframe>
      </div>
    </div>
  );
};

export default Hero;
