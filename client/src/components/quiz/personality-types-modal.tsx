import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { personalityTypes } from '@/lib/quiz-data';

interface PersonalityTypesModalProps {
  onClose: () => void;
}

export default function PersonalityTypesModal({ onClose }: PersonalityTypesModalProps) {
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
      data-testid="modal-personality-types"
    >
      <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">All Engineering Personality Types</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-close-modal"
            >
              <i className="fas fa-times text-xl"></i>
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {Object.values(personalityTypes).map((type) => (
              <Card key={type.id} className="bg-accent">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 ${
                      type.id === 'builder' ? 'bg-primary' :
                      type.id === 'designer' ? 'bg-purple-500' :
                      type.id === 'debugger' ? 'bg-orange-500' : 'bg-pink-500'
                    } rounded-full flex items-center justify-center mr-4`}>
                      <i className={`${type.icon} text-white text-xl`}></i>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">The {type.name}</h3>
                      <p className="text-sm text-muted-foreground">{type.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
