import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white p-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <main className="text-center flex-grow flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-shadow-lg">Khám phá tiềm năng sự nghiệp</h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Làm bài test toàn diện để hiểu rõ hơn về tính cách, trí tuệ cảm xúc, và sở thích nghề nghiệp của bạn. Từ đó, định hướng tương lai một cách vững chắc.
        </p>
        <Link to="/career-test">
          <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-200 font-bold text-lg px-8 py-6">
            Bắt đầu ngay
          </Button>
        </Link>
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default Index;