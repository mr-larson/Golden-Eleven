import { usePage } from '@inertiajs/vue3';

export function useTeamStyles() {
    const styles = usePage().props.teamStyles ?? {
        tactical:   { labels: {}, icons: {} },
        philosophy: { labels: {}, icons: {} },
    };

    const tacticalLabel = (key) => styles.tactical.labels[key] ?? key ?? '—';
    const tacticalIcon  = (key) => styles.tactical.icons[key]  ?? '';

    const philosophyLabel = (key) => styles.philosophy.labels[key] ?? key ?? '—';
    const philosophyIcon  = (key) => styles.philosophy.icons[key]  ?? '';

    // Couleurs Tailwind par style tactique
    const tacticalColor = (key) => ({
        offensive:  'bg-danger-100    text-danger-700    border-danger-200',
        defensive:  'bg-blue-100    text-blue-700    border-blue-200',
        possession: 'bg-positive-100 text-positive-700 border-positive-200',
        counter:    'bg-warning-100   text-warning-700   border-warning-200',
        balanced:   'bg-surface-sunken   text-ink   border-line',
    }[key] ?? 'bg-surface-sunken text-ink border-line');

    // Couleurs par philosophie
    const philosophyColor = (key) => ({
        stars:      'bg-yellow-100  text-yellow-700  border-yellow-200',
        collective: 'bg-accent-100    text-accent-700    border-accent-200',
        balanced:   'bg-violet-100  text-violet-700  border-violet-200',
        economist:  'bg-surface-sunken   text-ink-soft   border-line',
    }[key] ?? 'bg-surface-sunken text-ink-soft border-line');

    return {
        tacticalLabel, tacticalIcon, tacticalColor,
        philosophyLabel, philosophyIcon, philosophyColor,
    };
}
