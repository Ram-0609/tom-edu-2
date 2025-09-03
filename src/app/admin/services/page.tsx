
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { allServices as initialServices } from '@/lib/constants';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { ServiceForm, type ServiceCategory, type ServiceItem } from './service-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default function ServicesPage() {
  const [servicesData, setServicesData] = useState<ServiceCategory[]>(initialServices);
  const [selectedItem, setSelectedItem] = useState<{ categoryId: string; item: ServiceItem | null } | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddClick = (categoryId: string) => {
    setSelectedItem({ categoryId, item: null });
    setIsDialogOpen(true);
  };

  const handleEditClick = (categoryId: string, item: ServiceItem) => {
    setSelectedItem({ categoryId, item });
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (categoryId: string, itemId: string) => {
    setServicesData(servicesData.map(cat => {
        if (cat.id === categoryId) {
            return {
                ...cat,
                items: cat.items.filter(item => item.id !== itemId)
            };
        }
        return cat;
    }));
  };
  
  const handleFormSubmit = (formData: ServiceItem) => {
    if (selectedItem?.item) { // Editing
      setServicesData(servicesData.map(cat => {
        if (cat.id === selectedItem.categoryId) {
          return { ...cat, items: cat.items.map(i => i.id === selectedItem.item!.id ? formData : i) };
        }
        return cat;
      }));
    } else if (selectedItem) { // Adding
      setServicesData(servicesData.map(cat => {
        if (cat.id === selectedItem.categoryId) {
          return { ...cat, items: [...cat.items, formData] };
        }
        return cat;
      }));
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Services</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
           {/* The trigger is now part of the category header */}
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedItem?.item ? 'Edit Service' : 'Add New Service'}</DialogTitle>
            </DialogHeader>
            {selectedItem && <ServiceForm item={selectedItem.item} onSubmit={handleFormSubmit} />}
          </DialogContent>
        </Dialog>
      </div>

      <Accordion type="multiple" defaultValue={servicesData.map(s => s.id)} className="w-full">
        {servicesData.map(category => (
          <AccordionItem value={category.id} key={category.id}>
            <AccordionTrigger className="text-xl font-bold">{category.category}</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map(item => (
                    <Card key={item.id}>
                      <CardContent className="p-4 space-y-2">
                        <Image src={item.imageUrl} alt={item.name} width={400} height={300} className="rounded-md aspect-[4/3] object-cover" />
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline" onClick={() => handleEditClick(category.id, item)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDeleteClick(category.id, item.id)}>
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button onClick={() => handleAddClick(category.id)} variant="outline">
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Service to {category.category}
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
