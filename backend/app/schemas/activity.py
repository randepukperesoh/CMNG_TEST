from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field


class ActivityBase(BaseModel):
    name: str

    model_config = ConfigDict(from_attributes=True)


class ActivityRead(ActivityBase):
    id: int
    parent_id: int | None = None
    children: list[ActivityRead] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)
