import { useState, useRef, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  HiPencil,
  HiPhotograph,
  HiCheckCircle,
  HiPlus,
  HiCalendar,
  HiClock,
  HiLocationMarker,
  HiCurrencyDollar,
  HiDocumentText,
  HiUsers,
  HiLink,
  HiShieldCheck
} from 'react-icons/hi';
import { DynamicBackground } from './components/DynamicBackground';
import { GlassButton } from './components/GlassButton';
import { GlassInput } from './components/GlassInput';
import { darkenColor, extractColorsFromImage } from './utils/colors';
import { eventSchema, type EventFormData } from './schemas/eventSchema';

function App() {
  const [eventImage, setEventImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const backgroundFileInputRef = useRef<HTMLInputElement>(null);

  // UI State - using useState instead of Recoil
  const [backgroundColors, setBackgroundColors] = useState({
    primary: 'rgb(251, 207, 232)', // pastel pink
    secondary: 'rgb(221, 214, 254)', // pastel purple
  });
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  const [showCapacity, setShowCapacity] = useState(false);
  const [showLinks, setShowLinks] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: '',
      date: '',
      time: '',
      location: '',
      costPerPerson: '',
      description: '',
      capacity: undefined,
      links: [],
      privacy: '',
      eventImage: null,
      backgroundImage: null,
    },
  });

  // console.log(errors);

  const { fields: linkFields, append: appendLink, remove: removeLink } = useFieldArray<EventFormData>({
    control,
    name: 'links',
  });

  // Sync images with form
  useEffect(() => {
    setValue('eventImage', eventImage);
  }, [eventImage, setValue]);

  useEffect(() => {
    setValue('backgroundImage', backgroundImage);
  }, [backgroundImage, setValue]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageDataUrl = reader.result as string;
        setEventImage(imageDataUrl);

        // Create an image element to extract colors
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = () => {
          const colors = extractColorsFromImage(img);
          if (colors) {
            setBackgroundColors(colors);
          }
        };
        img.src = imageDataUrl;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  const handleBackgroundImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBackgroundButtonClick = () => {
    backgroundFileInputRef.current?.click();
  };

  const onSubmit = (data: EventFormData) => {
    alert(JSON.stringify(data, null, 2));
    console.log(data);
  };

  return (
    <DynamicBackground
      backgroundColors={backgroundColors}
      backgroundImage={backgroundImage}
    >
      <div className="min-h-screen p-8 text-white">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-12 gap-8">
          {/* Left side - 5/12 on md+, full width on mobile - Sticky */}
          <div className="col-span-12 md:col-span-5">
            <div className="sticky top-12">
              <div
                className="relative aspect-square w-full rounded-[32px] overflow-hidden"
                style={{
                  background: `linear-gradient(to bottom, ${backgroundColors.primary} 0%, ${backgroundColors.secondary} 30%)`,
                }}
              >
                {eventImage ? (
                  <img
                    src={eventImage}
                    alt="Event"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(to bottom, ${darkenColor(backgroundColors.primary, 0.9)} 0%, ${darkenColor(backgroundColors.secondary, 0.9)} 30%)`,
                    }}
                  >
                    <h1 className="text-6xl font-bold text-center px-8 text-white">
                      YOU'RE INVITED
                    </h1>
                  </div>
                )}

                {/* Edit button */}
                <button
                  onClick={handleEditClick}
                  className="absolute bottom-4 right-4 w-14 h-14 bg-white/30 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center hover:bg-white/40 transition-all border border-white/40"
                  aria-label="Edit event image"
                >
                  <HiPencil className="h-6 w-6" />
                </button>

                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Background image button */}
              <GlassButton
                onClick={handleBackgroundButtonClick}
                icon={<HiPhotograph className="h-5 w-5" />}
                className="w-full mt-4"
              >
                Select Background Image
              </GlassButton>

              {/* Hidden background file input */}
              <input
                ref={backgroundFileInputRef}
                type="file"
                accept="image/*"
                onChange={handleBackgroundImageUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Right side - 7/12 on md+, full width on mobile - Scrollable */}
          <div className="col-span-12 md:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Event Name - Large H1 style input */}
              <div>
                <input
                  id="title"
                  type="text"
                  {...register('title')}
                  className="w-full text-4xl md:text-5xl font-bold bg-transparent border-none focus:outline-none placeholder-white/40 text-white"
                  placeholder="Name your event"
                />
                {errors.title && (
                  <p className="mt-2 text-sm text-red-300">{errors.title.message}</p>
                )}
              </div>

              {/* Stacked Input Group */}
              <div className="bg-black/30 backdrop-blur-md border border-white/30 rounded-lg overflow-hidden">
                {/* Date & Time Row */}
                <div className="flex border-b border-white/30">
                  <div className="flex items-center flex-1 px-4 py-3">
                    <HiCalendar className="h-5 w-5 mr-3 text-white/60 shrink-0" />
                    <input
                      id="date"
                      type="date"
                      {...register('date')}
                      className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder-white/60"
                    />
                  </div>
                  <div className="w-px bg-white/30" />
                  <div className="flex items-center flex-1 px-4 py-3">
                    <HiClock className="h-5 w-5 mr-3 text-white/60 shrink-0" />
                    <input
                      id="time"
                      type="time"
                      {...register('time')}
                      className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder-white/60"
                    />
                  </div>
                </div>

                {/* Location Row */}
                <div className="border-b border-white/30">
                  <div className="flex items-center px-4 py-3">
                    <HiLocationMarker className="h-5 w-5 mr-3 text-white/60 shrink-0" />
                    <input
                      id="location"
                      type="text"
                      {...register('location')}
                      className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder-white/60"
                      placeholder="Location"
                    />
                  </div>
                </div>

                {/* Cost Per Person Row */}
                <div>
                  <div className="flex items-center px-4 py-3">
                    <HiCurrencyDollar className="h-5 w-5 mr-3 text-white/60 shrink-0" />
                    <input
                      id="costPerPerson"
                      type="text"
                      {...register('costPerPerson')}
                      className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder-white/60"
                      placeholder="Cost per person"
                    />
                  </div>
                </div>
              </div>

              {/* Validation errors for stacked group */}
              {(errors.date || errors.time || errors.location || errors.costPerPerson) && (
                <div className="space-y-1">
                  {errors.date && <p className="text-sm text-red-300">{errors.date.message}</p>}
                  {errors.time && <p className="text-sm text-red-300">{errors.time.message}</p>}
                  {errors.location && <p className="text-sm text-red-300">{errors.location.message}</p>}
                  {errors.costPerPerson && <p className="text-sm text-red-300">{errors.costPerPerson.message}</p>}
                </div>
              )}

              {/* Description */}
              <GlassInput
                icon={<HiDocumentText className="h-5 w-5" />}
                register={register('description')}
                rows={5}
                placeholder="Description"
                error={errors.description?.message}
              />

              {/* Optional Module Buttons */}
              <div className="flex flex-wrap gap-3">
                {/* Capacity Module */}
                {!showCapacity && (
                  <GlassButton
                    type="button"
                    onClick={() => setShowCapacity(true)}
                    icon={<HiPlus className="h-5 w-5" />}
                    variant="pill"
                  >
                    Add Capacity
                  </GlassButton>
                )}

                {/* Links Module */}
                {!showLinks && (
                  <GlassButton
                    type="button"
                    onClick={() => setShowLinks(true)}
                    icon={<HiPlus className="h-5 w-5" />}
                    variant="pill"
                  >
                    Add Links
                  </GlassButton>
                )}

                {/* Privacy Module */}
                {!showPrivacy && (
                  <GlassButton
                    type="button"
                    onClick={() => setShowPrivacy(true)}
                    icon={<HiPlus className="h-5 w-5" />}
                    variant="pill"
                  >
                    Add Privacy Policy
                  </GlassButton>
                )}
              </div>

              {/* Optional Module Content */}
              <div className="space-y-3">
                {showCapacity && (
                  <div className="bg-black/30 backdrop-blur-md border border-white/30 rounded-lg p-4 relative">
                    <button
                      type="button"
                      onClick={() => setShowCapacity(false)}
                      className="absolute top-4 right-4 text-white/60 hover:text-white transition-all"
                      aria-label="Remove capacity"
                    >
                      ✕
                    </button>
                    <label htmlFor="capacity" className="block text-sm font-medium mb-2">
                      Capacity
                    </label>
                    <GlassInput
                      icon={<HiUsers className="h-5 w-5" />}
                      type="number"
                      register={register('capacity', { valueAsNumber: true })}
                      placeholder="Maximum number of attendees"
                      error={errors.capacity?.message}
                      className="bg-black/20"
                    />
                  </div>
                )}

                {showLinks && (
                  <div className="bg-black/30 backdrop-blur-md border border-white/30 rounded-lg p-4 relative">
                    <button
                      type="button"
                      onClick={() => setShowLinks(false)}
                      className="absolute top-4 right-4 text-white/60 hover:text-white transition-all"
                      aria-label="Remove links"
                    >
                      ✕
                    </button>
                    <label className="block text-sm font-medium mb-2">Links</label>
                    <div className="space-y-2">
                      {linkFields.map((field, index) => (
                        <div key={field.id} className="flex gap-2">
                          <GlassInput
                            icon={<HiLink className="h-5 w-5" />}
                            register={register(`links.${index}.url` as const)}
                            placeholder="https://example.com"
                            className="bg-black/20"
                            containerClassName="flex-1"
                            error={errors.links?.[index]?.url?.message}
                          />
                          <button
                            type="button"
                            onClick={() => removeLink(index)}
                            className="px-4 py-3 bg-red-500/30 hover:bg-red-500/40 backdrop-blur-md border border-white/30 rounded-lg transition-all shrink-0"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => appendLink({ url: '' })}
                        className="w-full px-4 py-3 bg-black/20 hover:bg-black/30 backdrop-blur-md border border-white/30 rounded-lg transition-all flex items-center justify-center gap-2"
                      >
                        <HiPlus className="h-4 w-4" />
                        Add Link
                      </button>
                    </div>
                  </div>
                )}

                {showPrivacy && (
                  <div className="bg-black/30 backdrop-blur-md border border-white/30 rounded-lg p-4 relative">
                    <button
                      type="button"
                      onClick={() => setShowPrivacy(false)}
                      className="absolute top-4 right-4 text-white/60 hover:text-white transition-all"
                      aria-label="Remove privacy policy"
                    >
                      ✕
                    </button>
                    <label htmlFor="privacy" className="block text-sm font-medium mb-2">
                      Privacy Policy
                    </label>
                    <GlassInput
                      icon={<HiShieldCheck className="h-5 w-5" />}
                      register={register('privacy')}
                      rows={4}
                      placeholder="Enter privacy policy details"
                      error={errors.privacy?.message}
                      className="bg-black/20"
                    />
                  </div>
                )}
              </div>

              {/* Publish Button */}
              <GlassButton
                type="submit"
                icon={<HiCheckCircle className="h-5 w-5" />}
                className="w-full"
              >
                Publish Event
              </GlassButton>
            </form>
          </div>
        </div>
      </div>
    </DynamicBackground>
  );
}

export default App;
