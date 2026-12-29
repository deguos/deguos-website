import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  COMMUNITY_CHANNELS,
  COMMUNITY_GROUPS,
  CommunityChannel,
} from '../data/deguData';
import { SectionId } from './Header';
import {
  AsaniIcon,
  FacebookIcon,
  InstagramIcon,
  SocioonIcon,
  YouTubeIcon,
} from './SocialIcons';

interface CommunitiesSectionProps {
  onNavigate: (page: SectionId) => void;
}

function getChannelIcon(id: CommunityChannel['id']) {
  switch (id) {
    case 'youtube':
      return YouTubeIcon;
    case 'facebook':
      return FacebookIcon;
    case 'instagram':
      return InstagramIcon;
    case 'socioon':
      return SocioonIcon;
    case 'asani':
    default:
      return AsaniIcon;
  }
}

export function CommunitiesSection({ onNavigate }: CommunitiesSectionProps) {
  return (
    <section id="communities" className="min-h-[calc(100vh-140px)] bg-[#0B0E15]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="max-w-2xl">
          <h3 className="font-display text-lg font-medium tracking-tight text-slate-300 sm:text-xl">
            Connect with communities
          </h3>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="inline-block bg-gradient-to-r from-green-300 via-emerald-400 to-teal-300 bg-clip-text pr-1 italic leading-tight tracking-wide text-transparent">
              DeguOS communities
            </span>
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_CHANNELS.map((channel) => {
            const Icon = getChannelIcon(channel.id);
            return (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1018] p-6 transition-colors duration-150 hover:border-green-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center">
                      <Icon className="h-11 w-11" />
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-semibold text-white group-hover:text-green-400 transition-colors">
                    {channel.name}
                  </h2>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-medium text-green-400">
                  <span>Visit {channel.name}</span>
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-14 space-y-8 border-t border-white/10 pt-12">
          {COMMUNITY_GROUPS.map((group) => (
            <section
              key={group.id}
              id={`community-${group.id}`}
              aria-labelledby={`community-heading-${group.id}`}
              className="rounded-2xl border border-white/10 bg-[#0D1018] p-6 sm:p-7"
            >
              <h2
                id={`community-heading-${group.id}`}
                className="font-display text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl break-words"
              >
                <span className="inline-block max-w-full break-words bg-gradient-to-r from-green-300 via-emerald-400 to-teal-300 bg-clip-text pr-1 italic leading-tight tracking-wide text-transparent">
                  {group.title}
                </span>
              </h2>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1018] p-7">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Need help getting started?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Follow the step-by-step Calamares guide or download your preferred DeguOS 26.12
              flavour.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('blog-how-to-install')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
            >
              Installation Guide
            </button>
            <button
              type="button"
              onClick={() => onNavigate('download')}
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-500 transition-colors cursor-pointer"
            >
              Download DeguOS 26.12
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
