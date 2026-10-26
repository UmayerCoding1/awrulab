import MediaNavbar from '@/components/dashboard/media/media-navbar'
import { MediaOverview } from '@/components/dashboard/media/media-overview'

export default function page() {
    return (
        <div>
            <MediaNavbar />
            <MediaOverview />
        </div>
    )
}
