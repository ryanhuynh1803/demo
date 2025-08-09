import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800 p-4">
      <main className="text-center flex-grow flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Khám phá tiềm năng sự nghiệp</h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl text-gray-600">
          Làm bài test toàn diện để hiểu rõ hơn về tính cách, trí tuệ cảm xúc, và sở thích nghề nghiệp của bạn. Từ đó, định hướng tương lai một cách vững chắc.
        </p>
        <Link to="/career-test">
          <Button size="lg" variant="outline" className="font-bold text-lg px-8 py-6 border-2 border-gray-800">
            Bắt đầu ngay
          </Button>
        </Link>
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default Index;