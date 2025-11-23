import React from 'react'
import Card from "./CardComponent/Card";
import ExploreCard from "./CardComponent/ExploreCard";
import Intro from './CardComponent/Intro';

const Explore = () => {
    return (
        <>

            <div className="container mx-auto mt-20 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card
                        image="https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?w=400&auto=format&fit=crop&q=60"
                        date="2025-03-10"
                        title="Card Title 1"
                        description="Hello Hello Hello Hello Hello."
                    />

                    <Card
                        image="https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?w=400&auto=format&fit=crop&q=60"
                        date="2025-03-10"
                        title="Card Title 2"
                        description="Hello Hello Hello Hello Hello."
                    />

                    <Card
                        image="https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?w=400&auto=format&fit=crop&q=60"
                        date="2025-03-10"
                        title="Card Title 3"
                        description="Hello Hello Hello Hello Hello."
                    />

                    <Card
                        image="https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?w=400&auto=format&fit=crop&q=60"
                        date="2025-03-10"
                        title="Card Title 4"
                        description="Hello Hello Hello Hello Hello."
                    />

                    <Card
                        image="https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?w=400&auto=format&fit=crop&q=60"
                        date="2025-03-10"
                        title="Card Title 5"
                        description="Hello Hello Hello Hello Hello."
                    />

                    <Card
                        image="https://images.unsplash.com/photo-1763328719057-ff6b03c816d0?w=400&auto=format&fit=crop&q=60"
                        date="2025-03-10"
                        title="Card Title 6"
                        description="Hello Hello Hello Hello Hello."
                    />
                </div>
            </div>


            <div className="container mx-auto mt-20 flex flex-wrap gap-6 p-6">
                <ExploreCard
                    mainImage="https://images.unsplash.com/photo-1761839256840-7780a45b85dc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0M3x8fGVufDB8fHx8fA%3D%3D"
                    userImage="https://cdn.pixabay.com/photo/2018/12/23/09/45/toy-3890797_640.jpg"
                    username="Doraemon"
                    date="2025-04-15"
                    heading="Future of  24th century"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, in pretium orci vestibulum egetLorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna."
                    views={1245}
                />

                <ExploreCard
                    mainImage="https://images.unsplash.com/photo-1761839256840-7780a45b85dc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0M3x8fGVufDB8fHx8fA%3D%3D"
                    userImage="https://cdn.pixabay.com/photo/2018/12/23/09/45/toy-3890797_640.jpg"
                    username="Doraemon"
                    date="2025-04-15"
                    heading="Future of  24th century"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, in pretium orci vestibulum egetLorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna."
                    views={1245}
                />

                <ExploreCard
                    mainImage="https://images.unsplash.com/photo-1761839256840-7780a45b85dc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0M3x8fGVufDB8fHx8fA%3D%3D"
                    userImage="https://cdn.pixabay.com/photo/2018/12/23/09/45/toy-3890797_640.jpg"
                    username="Doraemon"
                    date="2025-04-15"
                    heading="Future of  24th century"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, in pretium orci vestibulum egetLorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna."
                    views={1245}
                />
                
            </div>

            <div className="">
                <Intro />
            </div>
        </>
    )
}

export default Explore
