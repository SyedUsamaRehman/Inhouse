import logoImage from '@assets/WhatsApp Image 2025-10-08 at 5.27.05 PM_1759926462584.jpeg';

export default function LogoPreview() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Logo and Color Preview</h1>
        <div className="bg-card p-8 rounded-md">
          <img src={logoImage} alt="Inhouse Logo" className="max-w-full h-auto" />
        </div>
        <div className="mt-8">
          <p className="text-muted-foreground">
            This is your logo image. Please describe the colors you'd like to use from this logo for the website theme.
          </p>
        </div>
      </div>
    </div>
  );
}
