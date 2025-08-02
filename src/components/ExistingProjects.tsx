const ExistingProjects = () => {
  return (
    <div>
      <h2 className="text-center mt-9 font-bold underline text-3xl">
        Existing Projects
      </h2>
      <div className="flex gap-4 justify-center mt-4">
        <iframe
          className="w-full max-w-xl aspect-video"
          title="YouTube video player"
          allow="autoplay; encrypted-media"
          allowFullScreen
          src="https://www.youtube.com/embed/gViEtIJ1DCw?autoplay=1&mute=1&loop=1&playlist=gViEtIJ1DCw"
        ></iframe>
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

export default ExistingProjects;
