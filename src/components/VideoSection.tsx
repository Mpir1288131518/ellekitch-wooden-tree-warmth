const VideoSection = () => {
  return (
    <section className="py-8 bg-background">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <div className="aspect-video bg-muted rounded-xl shadow-lg overflow-hidden">
            <video 
              controls
              className="w-full h-full object-cover"
              poster="/placeholder-video-poster.jpg"
            >
              <source src="/video1.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;