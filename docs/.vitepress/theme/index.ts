import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import './style.css';

import NumberOneStage from './components/NumberOneStage.vue';
import RankList from './components/RankList.vue';
import BrandMark from './components/BrandMark.vue';
import BrandLogo from './components/BrandLogo.vue';
import BrandHeader from './components/BrandHeader.vue';
import BrandDirectoryGrid from './components/BrandDirectoryGrid.vue';
import BrandDetailPanel from './components/BrandDetailPanel.vue';
import PlanMatrix from './components/PlanMatrix.vue';
import CompareTray from './components/CompareTray.vue';
import AffiliateLink from './components/AffiliateLink.vue';
import TopicLibrary from './components/TopicLibrary.vue';
import SourceNote from './components/SourceNote.vue';
import ChooserTool from './components/ChooserTool.vue';
import CostCalculator from './components/CostCalculator.vue';
import ClientDownloadSelector from './components/ClientDownloadSelector.vue';
import FixTriage from './components/FixTriage.vue';
import AiToolLogo from './components/AiToolLogo.vue';
import AiToolDirectory from './components/AiToolDirectory.vue';
import AiToolProfile from './components/AiToolProfile.vue';

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('NumberOneStage', NumberOneStage);
    app.component('RankList', RankList);
    app.component('BrandMark', BrandMark);
    app.component('BrandLogo', BrandLogo);
    app.component('BrandHeader', BrandHeader);
    app.component('BrandDirectoryGrid', BrandDirectoryGrid);
    app.component('BrandDetailPanel', BrandDetailPanel);
    app.component('PlanMatrix', PlanMatrix);
    app.component('CompareTray', CompareTray);
    app.component('AffiliateLink', AffiliateLink);
    app.component('TopicLibrary', TopicLibrary);
    app.component('SourceNote', SourceNote);
    app.component('ChooserTool', ChooserTool);
    app.component('CostCalculator', CostCalculator);
    app.component('ClientDownloadSelector', ClientDownloadSelector);
    app.component('FixTriage', FixTriage);
    app.component('AiToolLogo', AiToolLogo);
    app.component('AiToolDirectory', AiToolDirectory);
    app.component('AiToolProfile', AiToolProfile);
  }
} satisfies Theme;
