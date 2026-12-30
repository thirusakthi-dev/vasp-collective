import { ActionButton } from '@/shared/components/ui/ActionButton';
import { TextLink } from '@/shared/components/ui/TextLink';

export function SystemActions({
  primary,
  secondary,
}: {
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
      <ActionButton
        href={primary.href}
        variant="primary"
        className="px-unit-xl py-unit-md"
      >
        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[0.8px]">
          {primary.label}
        </span>
      </ActionButton>

      {secondary && (
        <div className="text-[var(--vasp-white)] [&_a]:!text-[var(--vasp-white)] [&_a:hover]:!text-[var(--vasp-silver)]">
          <TextLink href={secondary.href}>
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.2px]">
              {secondary.label}
            </span>
          </TextLink>
        </div>
      )}
    </div>
  );
}
