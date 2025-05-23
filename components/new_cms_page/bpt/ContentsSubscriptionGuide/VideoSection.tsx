'use client';

import React, { useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import VideoFileInput from '@/components/new_cms/common/input/VideoFileInput';

const VideoSection = () => {
    return (
        <>
            <SubTitle>가입안내 동영상 첨부</SubTitle>
            <VideoFileInput />
        </>
    );
};

export default VideoSection;
