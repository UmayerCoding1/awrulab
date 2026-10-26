import React from 'react'
import MediaNavbar from './media-navbar'
import { MediaOverview } from './media-overview'
import { MediaFilter } from './media-filter'
import { MediaFolders } from './media-folders'

export const MediaContent = () => {
    return (
        <div>
            <MediaNavbar />
            <MediaOverview />
            {/* <MediaFilter /> */}
            <MediaFolders />
        </div>
    )
}
