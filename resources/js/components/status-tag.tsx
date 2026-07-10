import { Badge } from './ui/badge';

const StatusTag = ({ text }: { text: string }) => {
    const getBgColor = () => {
        switch (text.toLocaleLowerCase()) {
            case 'inactive':
            case 'pending':
                return '#c2bf2d';
            case 'published':
            case 'approved':
            case 'present':
            case 'active':
                return '#28894a';
            case 'rejected':
                return '#e98780ff';
            default:
                return '#e6e6e6';
        }
    };

    return (
        <Badge variant="secondary" style={{ backgroundColor: getBgColor() }} className="min-h-6 rounded-sm text-white uppercase">
            {text}
        </Badge>
    );
};

export default StatusTag;
