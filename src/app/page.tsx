import Binder from '@/components/binder/Binder';
import MePage from '@/components/binder/MePage';
import WorkPage from '@/components/binder/WorkPage';
import BuiltPage from '@/components/binder/BuiltPage';
import WinsPage from '@/components/binder/WinsPage';
import HiPage from '@/components/binder/HiPage';
import { PageBreak } from '@/components/binder/PageTitle';

export default function Home() {
  return (
    <Binder>
      <main id="main">
        <MePage />
        <PageBreak />
        <WorkPage />
        <PageBreak />
        <BuiltPage />
        <PageBreak />
        <WinsPage />
        <PageBreak />
        <HiPage />
      </main>
    </Binder>
  );
}
