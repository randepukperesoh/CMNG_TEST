type OrganisationMapStatusProps = {
  children: string;
};

export const OrganisationMapStatus = ({ children }: OrganisationMapStatusProps) => {
  return (
    <div className="bg-card/95 text-muted-foreground absolute top-4 left-4 z-[500] rounded-md border px-3 py-2 text-sm shadow-sm backdrop-blur">
      {children}
    </div>
  );
};
