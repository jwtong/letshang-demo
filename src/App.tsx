import { zodResolver } from '@hookform/resolvers/zod';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useForm, type Control, type UseFormRegister } from 'react-hook-form';
import {
  HiCalendar,
  HiCheckCircle,
  HiClock,
  HiCurrencyDollar,
  HiDocumentText,
  HiLocationMarker,
  HiPencil,
  HiPhone,
  HiPhotograph,
} from 'react-icons/hi';
import { RecoilRoot, useRecoilValue } from 'recoil';
import { DynamicBackground } from './components/DynamicBackground';
import { GlassButton } from './components/GlassButton';
import { GlassInput } from './components/GlassInput';
import { LinkArrayField } from './components/LinkArrayField';
import type { EventFormData } from './schemas/eventSchema';
import { eventSchemaState } from './state/eventState';
import type { Module } from './types/schema';
import { darkenColor, extractColorsFromImage } from './utils/colors';
import { getIcon } from './utils/iconMapper';
import { buildEventSchema } from './utils/schemaBuilder';

function AppContent() {
  const [eventImage, setEventImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const backgroundFileInputRef = useRef<HTMLInputElement>(null);

  const [backgroundColors, setBackgroundColors] = useState({
    primary: 'rgb(251, 207, 232)', // pastel pink
    secondary: 'rgb(221, 214, 254)', // pastel purple
  });
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [activeModules, setActiveModules] = useState<Set<string>>(new Set());

  // Fetch schema from backend (keeping Recoil for backend mock)
  const schema = useRecoilValue(eventSchemaState);

  // Build dynamic Zod schema based on active modules
  const dynamicSchema = useMemo(
    () => buildEventSchema(schema, activeModules),
    [schema, activeModules]
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(dynamicSchema) as any,
    defaultValues: {
      title: '',
      phoneNumber: '',
      date: '',
      time: '',
      location: '',
      costPerPerson: '',
      description: '',
      eventImage: null,
      backgroundImage: null,
    },
  });

  // console.log(errors);

  // Sync images with form
  useEffect(() => {
    setValue('eventImage' as never, eventImage as never);
  }, [eventImage, setValue]);

  useEffect(() => {
    setValue('backgroundImage' as never, backgroundImage as never);
  }, [backgroundImage, setValue]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageDataUrl = reader.result as string;
        setEventImage(imageDataUrl);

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

  const toggleModule = (moduleId: string) => {
    setActiveModules((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
      } else {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  const onSubmit = (data: unknown) => {
    alert(JSON.stringify(data, null, 2));
    console.log(data);
  };

  // Render dynamic module content
  const renderModuleContent = (module: Module) => {
    if (!activeModules.has(module.id)) return null;

    return (
      <div key={module.id} className="bg-black/30 backdrop-blur-md border border-white/30 rounded-lg p-4 relative">
        <button
          type="button"
          onClick={() => toggleModule(module.id)}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-all"
          aria-label={`Remove ${module.name}`}
        >
          ✕
        </button>

        {module.fields.map((field) => {
          const IconComponent = getIcon(field.icon);

          if (field.type === 'url-array') {
            // Special handling for link arrays - use separate component to avoid conditional hook
            return (
              <LinkArrayField
                key={field.id}
                field={field}
                control={control as Control<EventFormData>}
                register={register as UseFormRegister<EventFormData>}
                errors={errors}
              />
            );
          }

          // Standard field rendering
          return (
            <div key={field.id}>
              <label htmlFor={field.id} className="block text-sm font-medium mb-2">
                {field.label}
              </label>
              <GlassInput
                icon={<IconComponent className="h-5 w-5" />}
                type={field.type}
                register={register(field.id as never, field.type === 'number' ? { valueAsNumber: true } : {})}
                rows={field.type === 'textarea' ? 4 : undefined}
                placeholder={field.placeholder}
                error={
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  ((errors as any)?.[field.id]?.message) as string | undefined
                }
                className="bg-black/20"
              />
            </div>
          );
        })}
      </div>
    );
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

                <button
                  onClick={handleEditClick}
                  className="absolute bottom-4 right-4 w-14 h-14 bg-white/30 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center hover:bg-white/40 transition-all border border-white/40"
                  aria-label="Edit event image"
                >
                  <HiPencil className="h-6 w-6" />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              <GlassButton
                onClick={handleBackgroundButtonClick}
                icon={<HiPhotograph className="h-5 w-5" />}
                className="w-full mt-4"
              >
                Select Background Image
              </GlassButton>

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
                  <p className="mt-2 text-sm text-red-300">{errors.title.message?.toString()}</p>
                )}
              </div>

              {/* Phone Number */}
              <GlassInput
                icon={<HiPhone className="h-5 w-5" />}
                register={register('phoneNumber')}
                type="tel"
                placeholder="Phone number"
                error={errors.phoneNumber?.message?.toString()}
              />

              {/* Stacked Input Group */}
              <div className="bg-black/30 backdrop-blur-md border border-white/30 rounded-lg overflow-hidden">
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
                  {errors.date && <p className="text-sm text-red-300">{errors.date.message?.toString()}</p>}
                  {errors.time && <p className="text-sm text-red-300">{errors.time.message?.toString()}</p>}
                  {errors.location && <p className="text-sm text-red-300">{errors.location.message?.toString()}</p>}
                  {errors.costPerPerson && <p className="text-sm text-red-300">{errors.costPerPerson.message?.toString()}</p>}
                </div>
              )}

              {/* Description */}
              <GlassInput
                icon={<HiDocumentText className="h-5 w-5" />}
                register={register('description')}
                rows={5}
                placeholder="Description"
                error={errors.description?.message?.toString()}
              />

              {/* Dynamic Module Buttons */}
              <div className="flex flex-wrap gap-3">
                {schema.modules.map((module) => {
                  if (activeModules.has(module.id)) return null;

                  const IconComponent = getIcon(module.icon);

                  return (
                    <GlassButton
                      key={module.id}
                      type="button"
                      onClick={() => toggleModule(module.id)}
                      icon={<IconComponent className="h-5 w-5" />}
                      variant="pill"
                    >
                      {module.name}
                    </GlassButton>
                  );
                })}
              </div>

              {/* Dynamic Module Content */}
              <div className="space-y-3">
                {schema.modules.map((module) => renderModuleContent(module))}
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

function App() {
  return (
    <RecoilRoot>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-200 to-purple-200">
          <div className="text-2xl font-bold text-white">Loading...</div>
        </div>
      }>
        <AppContent />
      </Suspense>
    </RecoilRoot>
  );
}

export default App;
