import { component$ } from "@builder.io/qwik";
import "./section.scss";

interface SectionProps {
    title: string;
    description: string;
    backgroundImg: string;
    leftBtnText: string;
    rightBtnText?: string;
}

const Section = component$<SectionProps>(({title, description, backgroundImg, leftBtnText, rightBtnText}) => {
    return (
        <div class="section" style={{backgroundImage : `url('/images/${backgroundImg}')`}}>
            <div class="section-header">
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <div class="section-footer">
                <div class="btn-group">
                    <div class="btn btn-left">{leftBtnText}</div>
                    {rightBtnText && (
                        <div class="btn btn-right">{rightBtnText}</div>
                    )}
                </div>
                <img class="icon" src="/images/down-arrow.svg" alt="down-arrow" />
            </div>
        </div>
    )
})


export default Section;