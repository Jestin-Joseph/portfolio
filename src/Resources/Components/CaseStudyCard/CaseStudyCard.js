import React, { useEffect } from 'react'
import styles from "./CaseStudyCard.module.scss"
import { X } from 'lucide-react';

function CaseStudyCard({ data, onClose }) {

    useEffect(() => {

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    return (
        <div className={styles.CaseStudyCard_container}>
            <div className={styles.CaseStudyCard_content}>
                <button onClick={onClose} className={styles.caseStudy_cardCloseBtn}><X /></button>

                <p className={styles.caseStudy_cardSubTitle}>{data?.type}</p>
                <p className={styles.caseStudy_cardTitle}>{data?.title}</p>
                <div className={styles.caseStudy_details}>
                    <div className={styles.caseStudy_detailsItem}>
                        <p className={styles.caseStudy_detailsTitle}>The problem</p>
                        <p className={styles.caseStudy_detailsDesc}>{data?.caseStudy?.problem}</p>
                    </div>
                    <div className={styles.caseStudy_detailsItem}>
                        <p className={styles.caseStudy_detailsTitle}>What I owned</p>
                        <p className={styles.caseStudy_detailsDesc}>{data?.caseStudy?.myContribution}</p>
                    </div>
                    <div className={styles.caseStudy_detailsItem}>
                        <p className={styles.caseStudy_detailsTitle}>Key decision</p>
                        <p className={styles.caseStudy_detailsDesc}>{data?.caseStudy?.decision}</p>
                    </div>
                    <div className={styles.caseStudy_detailsItem}>
                        <p className={styles.caseStudy_detailsTitle}>How I checked it</p>
                        <p className={styles.caseStudy_detailsDesc}>{data?.caseStudy?.check}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CaseStudyCard