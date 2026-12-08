import { useState } from "react";
import styles from "./WorkCard.module.scss";
import CaseStudyCard from "../CaseStudyCard/CaseStudyCard"
function WorkCard({ thumbnail, desc, title, type, metric, caseStudy }) {
    const [showCaseStudy, setShowCaseStudy] = useState(false);

    const onReadCaseStudy = () => {
        setShowCaseStudy(true);
    }
    return (
        <div className={styles.workCard_container}>
            <div className={styles.workHead}>
                <img src={thumbnail} alt="ss" />
            </div>
            <span>
                <div className={styles.workDesc_container}>
                    <p className={styles.type}>{type}</p>
                    <div className={styles.heading}>
                        <p className={styles.title}>
                            {title}
                        </p>

                        <div className={styles.metric}>
                            <p className={styles.value}>{metric.value}</p>
                            <p className={styles.what}>{metric.what}</p>
                        </div>
                    </div>
                    <p className={styles.desc}>
                        {desc}
                    </p>

                </div>
                <button onClick={onReadCaseStudy} className={styles.caseStudyBtn}>Read Case Study</button>
            </span>
            {showCaseStudy &&
                <CaseStudyCard
                    data={{ type, title, caseStudy }}
                    onClose={() => { setShowCaseStudy(false) }}
                />
            }
        </div>
    )
}

export default WorkCard