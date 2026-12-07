import type { Meta, StoryObj } from '@storybook/react';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "../src/index.js";

function Example() {
  return (
    <Carousel className="w-52"><CarouselContent>{[1, 2, 3].map((number) => <CarouselItem key={number}><div className="rounded-md bg-muted p-8 text-center">示例 {number}</div></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
  );
}

export default {
  id: 'ui-carousel',
  title: '基础组件/Carousel',
  component: Carousel,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
