package utils;

export function getGreeting(hour: number): string {
    if (hour < 12) {
        return 'Good morning!';
    } else if (hour >= 12 && hour <= 17) {
        return 'Good afternoon!';
    } else {
        return 'Good evening!';
    }
}