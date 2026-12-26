import { Component } from 'react';

import { createHashRouter, RouterProvider } from 'react-router-dom';

import localforage from 'localforage/src/localforage.js';

import AssessmentResults from './pages/AssessmentResults.jsx';
import AssessmentSection from './pages/AssessmentSection.jsx';
import RootLayout from './pages/RootLayout.jsx';
import Home from './pages/Home.jsx';

import Utils from './components/Utils.js';

import 'bootstrap/dist/css/bootstrap.min.css';
import './css/styles.css';

export function createAsessAppRoutes(db, version) {
  return [
    {
      path: '/',
      element: <RootLayout version={version} />,
      children: [
        {
          path: '/',
          element: <Home />,
          loader: async () => {
            let assessmentData = await import('./data/assessments.json');
            return {
              assessments: assessmentData.assessments,
              db: db,
            };
          },
        },
        {
          path: '/assessments/:aid/section/:sid',
          element: <AssessmentSection />,
          loader: async ({ params }) => {
            let assessmentData = await import('./data/assessments.json');
            let answers = await db.getItem(Utils.getAssessmentId(params.aid));
            const aid = parseInt(params.aid);
            let section;
            if (aid == 1) {
              let temperamentsAssessmentData =
                await import('./data/temperaments.json');
              section =
                temperamentsAssessmentData.assessment.sections[params.sid - 1];
            } else if (aid == 2) {
              let spiritualGiftsAssessmentData =
                await import('./data/spiritual_gifts.json');
              section =
                spiritualGiftsAssessmentData.assessment.sections[
                  params.sid - 1
                ];
            } else if (aid == 3) {
              let emlMarriageSinglenessData =
                await import('./data/eml_marriage_singleness.json');
              section =
                emlMarriageSinglenessData.assessment.sections[params.sid - 1];
            } else if (aid == 4) {
              let emlLovingUnionData =
                await import('./data/eml_loving_union.json');
              section = emlLovingUnionData.assessment.sections[params.sid - 1];
            } else if (aid == 5) {
              let antiochGiftsData =
                await import('./data/antioch_spiritual_gifts.json');
              section = antiochGiftsData.assessment.sections[params.sid - 1];
            } else {
              section = null;
            }
            return {
              answers: answers,
              assessment: assessmentData.assessments[aid - 1],
              db: db,
              section: section,
            };
          },
        },
        {
          path: '/assessments/:aid/results',
          element: <AssessmentResults />,
          loader: async ({ params }) => {
            let assessmentData = await import('./data/assessments.json');
            let answers = await db.getItem(Utils.getAssessmentId(params.aid));
            const aid = parseInt(params.aid);
            let scoring;
            if (aid == 1) {
              let temperamentsAssessmentData =
                await import('./data/temperaments.json');
              scoring = temperamentsAssessmentData.scoring;
            } else if (aid == 2) {
              let spiritualGiftsAssessmentData =
                await import('./data/spiritual_gifts.json');
              scoring = spiritualGiftsAssessmentData.scoring;
            } else if (aid == 3) {
              let emlMarriageSinglenessAssessmentData =
                await import('./data/eml_marriage_singleness.json');
              scoring = emlMarriageSinglenessAssessmentData.scoring;
            } else if (aid == 4) {
              let emlLovingUnionData =
                await import('./data/eml_loving_union.json');
              scoring = emlLovingUnionData.scoring;
            } else if (aid == 5) {
              let antiochGiftsData =
                await import('./data/antioch_spiritual_gifts.json');
              scoring = antiochGiftsData.scoring;
            } else {
              scoring = null;
            }
            return {
              answers: answers,
              assessment: assessmentData.assessments[aid - 1],
              scoring: scoring,
            };
          },
        },
      ],
    },
  ];
}

export default class AssessApp extends Component {
  constructor(props) {
    super(props);

    this.db = localforage.createInstance({
      name: 'assessments',
    });
  }

  componentDidMount() {
    const db = this.db;
    db.ready().then(() => {
      console.info(`localforage driver is ${db.driver()}`);
    });
  }

  render() {
    const props = this.props;

    const router = createHashRouter(
      createAsessAppRoutes(this.db, props.version)
    );

    return (
      <RouterProvider
        router={router}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      />
    );
  }
}
