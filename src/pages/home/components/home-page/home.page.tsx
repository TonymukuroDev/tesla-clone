import { component$ } from "@builder.io/qwik";
import "./home.page.scss";
import Section from "~/components/section/section";




const Home = component$(() => {

    const sectionData = [
        {
            title: "Model S",
            description: "Experience the future of electric driving.",
            backgroundImg: "model-s.jpg",
            leftBtnText: "Custom Order",
            rightBtnText: "Existing Inventory"
        },
        {
            title: "Model 3",
            description: "The most affordable electric car.",
            backgroundImg: "model-3.jpg",
            leftBtnText: "Custom Order",
            rightBtnText: "Existing Inventory"
        },
        {
            title: "Model X",
            description: "The SUV of the future.",
            backgroundImg: "model-x.jpg",
            leftBtnText: "Custom Order",
            rightBtnText: "Existing Inventory"
        },
        {
            title: "Model Y",
            description: "The compact electric SUV.",
            backgroundImg: "model-y.jpg",
            leftBtnText: "Custom Order",
            rightBtnText: "Existing Inventory"
        },
        {
            title: "Solar Panels",
            description: "Power your home with the sun.",
            backgroundImg: "solar-panel.jpg",
            leftBtnText: "Order Now",
            rightBtnText: "Learn More"
        },
        {
            title: "Solar Roof",
            description: "A roof that generates energy.",
            backgroundImg: "solar-roof.jpg",
            leftBtnText: "Order Now",
            rightBtnText: "Learn More"
        },
        {
            title: "Accessories",
            description: "Enhance your Tesla experience.",
            backgroundImg: "accessories.jpg",
            leftBtnText: "Shop Now"
        }
    ]
    return (
        <div class="home">
            {
                sectionData.map((section) => (
                    <Section
                        title={section.title}
                        description={section.description}
                        backgroundImg={section.backgroundImg}
                        leftBtnText={section.leftBtnText}
                        rightBtnText={section.rightBtnText}
                    />
                ))
            }

            {
                /*
                <Section
                    title="Model S"
                    description="Experience the future of electric driving."
                    backgroundImg="model-s.jpg"
                    leftBtnText="Custom Order"
                    rightBtnText="Existing Inventory"
                />
                <Section
                    title="Model 3"
                    description="The most affordable electric car."
                    backgroundImg="model-3.jpg"
                    leftBtnText="Custom Order"
                    rightBtnText="Existing Inventory"
                />
                <Section
                    title="Model X"
                    description="The SUV of the future."
                    backgroundImg="model-x.jpg"
                    leftBtnText="Custom Order"
                    rightBtnText="Existing Inventory"
                />
                <Section
                    title="Model Y"
                    description="The compact electric SUV."
                    backgroundImg="model-y.jpg"
                    leftBtnText="Custom Order"
                    rightBtnText="Existing Inventory"
                />
                <Section
                    title="Solar Panels"
                    description="Power your home with the sun."
                    backgroundImg="solar-panel.jpg"
                    leftBtnText="Order Now"
                    rightBtnText="Learn More"
                />
                <Section
                    title="Solar Roof"
                    description="A roof that generates energy."
                    backgroundImg="solar-roof.jpg"
                    leftBtnText="Order Now"
                    rightBtnText="Learn More"
                />
                <Section
                title="Accessories"
                description="Enhance your Tesla experience."
                backgroundImg="accessories.jpg"
                leftBtnText="Shop Now"
                />
                */
            }
        </div>
    )
})


export default Home;