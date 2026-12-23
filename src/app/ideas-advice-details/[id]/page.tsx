import Setting from '@/components/common/setting/Setting';
import IdeasAdviceDetailsMain from '@/components/ideas-advice-details/IdeasAdviceDetailsMain';
import Wrapper from '@/layout/DefaultWrapper';
import React from 'react';

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
    const id = Number((await params).id);
    return (
        <Wrapper>
            <div className="ms-all-content ms-all-content-space">
                <main>
                    <IdeasAdviceDetailsMain id={id} />
                    <Setting />
                </main>
            </div>
        </Wrapper>
    );
};

export default page;
