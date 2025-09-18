const VideoSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video bg-muted rounded-xl shadow-lg overflow-hidden">
            {/* Placeholder for video - would be replaced with actual video embed */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-wood-light to-wood-medium">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-wood-dark mb-2">Product Demonstration</h3>
                  <p className="text-muted-foreground">See how our trivet protects your surfaces in action</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;